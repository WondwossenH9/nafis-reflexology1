import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertBookingSchema, 
  insertContactMessageSchema,
  insertBlogPostSchema,
  insertTestimonialSchema,
  insertNewsletterSubscriberSchema,
  insertGiftCertificateSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Bookings
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ message: "Invalid booking data" });
    }
  });

  // Contact Messages
  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact messages" });
    }
  });

  app.post("/api/contact-messages", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ message: "Invalid contact message data" });
    }
  });

  // Blog Posts
  app.get("/api/blog-posts", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog-posts/featured", async (req, res) => {
    try {
      const posts = await storage.getFeaturedBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured blog posts" });
    }
  });

  app.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.slug);
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  // Testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  app.get("/api/testimonials/featured", async (req, res) => {
    try {
      const testimonials = await storage.getFeaturedTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured testimonials" });
    }
  });

  // Newsletter
  app.get("/api/newsletter", async (_req, res) => {
    try {
      const subs = await storage.getNewsletterSubscribers();
      res.json(subs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subscribers" });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    try {
      const validated = insertNewsletterSubscriberSchema.parse(req.body);
      const sub = await storage.createNewsletterSubscriber(validated);
      res.status(201).json(sub);
    } catch (error) {
      res.status(400).json({ message: "Invalid newsletter data" });
    }
  });

  // Gift Certificates
  app.get("/api/gift-certificates", async (_req, res) => {
    try {
      const all = await storage.getGiftCertificates();
      res.json(all);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gift certificates" });
    }
  });

  app.get("/api/gift-certificates/:code", async (req, res) => {
    try {
      const gift = await storage.getGiftCertificateByCode(req.params.code);
      if (!gift) return res.status(404).json({ message: "Gift certificate not found" });
      res.json(gift);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gift certificate" });
    }
  });

  app.post("/api/gift-certificates", async (req, res) => {
    try {
      const payload = insertGiftCertificateSchema.parse(req.body);
      const gift = await storage.createGiftCertificate({ ...payload });
      res.status(201).json(gift);
    } catch (error) {
      res.status(400).json({ message: "Invalid gift certificate data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
