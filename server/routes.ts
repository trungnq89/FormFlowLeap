import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { applicationFormSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Application routes
  app.post('/api/applications', async (req, res) => {
    try {
      // Validate request body
      const { formData } = req.body;

      if (!formData) {
        return res.status(400).json({ 
          message: "Form data is required" 
        });
      }

      // Create application
      const application = await storage.createApplication(formData);

      return res.status(201).json(application);
    } catch (error) {
      console.error('Error creating application:', error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors
        });
      }
      
      return res.status(500).json({ 
        message: "Internal server error" 
      });
    }
  });

  app.get('/api/applications/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({
          message: "Invalid application ID"
        });
      }
      
      const application = await storage.getApplicationById(id);
      
      if (!application) {
        return res.status(404).json({
          message: "Application not found"
        });
      }
      
      return res.status(200).json(application);
    } catch (error) {
      console.error('Error fetching application:', error);
      return res.status(500).json({
        message: "Internal server error"
      });
    }
  });

  app.patch('/api/applications/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({
          message: "Invalid application ID"
        });
      }
      
      // Get the application first to make sure it exists
      const application = await storage.getApplicationById(id);
      
      if (!application) {
        return res.status(404).json({
          message: "Application not found"
        });
      }
      
      // Update the application
      const updatedApplication = await storage.updateApplication(id, req.body);
      
      return res.status(200).json(updatedApplication);
    } catch (error) {
      console.error('Error updating application:', error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.errors
        });
      }
      
      return res.status(500).json({
        message: "Internal server error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
