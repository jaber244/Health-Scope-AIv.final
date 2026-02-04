import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import { db } from "./db";
import * as schema from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.analyze.path, async (req, res) => {
    try {
      const { symptoms } = api.analyze.input.parse(req.body);

      const prompt = `
        You are MedScope AI, a helpful medical assistant. 
        Analyze the following symptoms: "${symptoms}".
        
        Provide a structured response with:
        1. Analysis: Potential causes and explanation.
        2. Action Plan: Clear steps on what to do next.
        3. Safety Alerts: Important warning signs or red flags.
        
        If the symptoms indicate a medical emergency or severe condition, set 'isSevere' to true.
        
        Return JSON format: { "analysis": "string (markdown allowed)", "isSevere": boolean }
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(completion.choices[0].message.content || "{}");
      
      const inquiry = await storage.createInquiry({
        symptoms,
        response: result.analysis || "Analysis failed.",
        type: "text",
        isSevere: result.isSevere || false,
      });

      res.json({
        analysis: inquiry.response,
        isSevere: inquiry.isSevere ?? false,
        inquiryId: inquiry.id,
      });

    } catch (err) {
      console.error(err);
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Failed to analyze symptoms." });
      }
    }
  });

  app.post(api.analyzeVision.path, async (req, res) => {
    try {
      const { image, symptoms } = api.analyzeVision.input.parse(req.body);

      const prompt = `
        You are MedScope AI. Analyze this medical image.
        ${symptoms ? `Patient symptoms: "${symptoms}"` : ""}
        
        Provide:
        1. Analysis: Describe what you see and potential conditions.
        2. Action Plan: Recommended next steps.
        3. Safety Alerts: Warning signs.
        
        Disclaimer: You are an AI, not a doctor.
        If it looks severe, set 'isSevere' to true.
        
        Return JSON format: { "analysis": "string (markdown allowed)", "isSevere": boolean }
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              {
                type: "image_url",
                image_url: {
                  url: image.startsWith("data:") ? image : `data:image/jpeg;base64,${image}`,
                },
              },
            ],
          },
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(completion.choices[0].message.content || "{}");

      const inquiry = await storage.createInquiry({
        symptoms: symptoms || "Image Analysis",
        response: result.analysis || "Analysis failed.",
        type: "vision",
        imageUrl: "Image uploaded", // Don't store full base64 in DB for now to save space, or maybe we should? Schema has text, base64 might be too large for 'text' column depending on DB. Postgres TEXT is fine but let's keep it simple.
        isSevere: result.isSevere || false,
      });

      res.json({
        analysis: inquiry.response,
        isSevere: inquiry.isSevere ?? false,
        inquiryId: inquiry.id,
      });

    } catch (err) {
      console.error(err);
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Failed to analyze image." });
      }
    }
  });

  app.get(api.inquiries.get.path, async (req, res) => {
    const inquiry = await storage.getInquiry(Number(req.params.id));
    if (!inquiry) return res.status(404).json({ message: "Not found" });
    res.json(inquiry);
  });

  // Seed data
  const existingInquiries = await db.select().from(schema.inquiries).limit(1);
  if (existingInquiries.length === 0) {
    await storage.createInquiry({
      symptoms: "Mild headache and fatigue",
      response: JSON.stringify({
        analysis: "Common tension headache or dehydration.",
        actionPlan: "Drink water, rest, take over-the-counter pain relief.",
        safetyAlerts: "Seek help if headache becomes severe or is accompanied by vision changes."
      }),
      type: "text",
      isSevere: false,
    });
    console.log("Seeded database with example inquiry");
  }

  return httpServer;
}
