import { 
  type User, 
  type InsertUser, 
  type Booking, 
  type InsertBooking,
  type ContactMessage,
  type InsertContactMessage,
  type BlogPost,
  type InsertBlogPost,
  type Testimonial,
  type InsertTestimonial
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  
  // Contact Messages
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  
  // Blog Posts
  getBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  
  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;

  // Newsletter
  getNewsletterSubscribers(): Promise<import("@shared/schema").NewsletterSubscriber[]>;
  createNewsletterSubscriber(subscriber: import("@shared/schema").InsertNewsletterSubscriber): Promise<import("@shared/schema").NewsletterSubscriber>;

  // Gift Certificates
  getGiftCertificates(): Promise<import("@shared/schema").GiftCertificate[]>;
  getGiftCertificateByCode(code: string): Promise<import("@shared/schema").GiftCertificate | undefined>;
  createGiftCertificate(gift: import("@shared/schema").InsertGiftCertificate): Promise<import("@shared/schema").GiftCertificate>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bookings: Map<string, Booking>;
  private contactMessages: Map<string, ContactMessage>;
  private blogPosts: Map<string, BlogPost>;
  private testimonials: Map<string, Testimonial>;
  private newsletterSubscribers: Map<string, import("@shared/schema").NewsletterSubscriber>;
  private giftCertificates: Map<string, import("@shared/schema").GiftCertificate>;

  constructor() {
    this.users = new Map();
    this.bookings = new Map();
    this.contactMessages = new Map();
    this.blogPosts = new Map();
    this.testimonials = new Map();
    this.newsletterSubscribers = new Map();
    this.giftCertificates = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample blog posts
    const sampleBlogPosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "How Reflexology Helps with Migraines: A Natural Approach",
        slug: "reflexology-migraines-natural-approach",
        excerpt: "Discover how targeted foot pressure points can provide natural relief from chronic migraines and tension headaches...",
        content: "Migraines affect millions of people worldwide, and while traditional medications can help, many people are seeking natural alternatives. Foot reflexology offers a gentle, non-invasive approach to migraine relief...",
        category: "Health & Wellness",
        readTime: 5,
        imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        publishedAt: new Date("2024-03-15"),
        featured: true,
      },
      {
        id: randomUUID(),
        title: "DIY Foot Massage: 5 Pressure Points You Can Do at Home",
        slug: "diy-foot-massage-pressure-points",
        excerpt: "Learn simple reflexology techniques you can practice at home to reduce stress and promote daily wellness...",
        content: "While professional reflexology sessions provide the best results, there are simple techniques you can practice at home...",
        category: "Self-Care",
        readTime: 7,
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        publishedAt: new Date("2024-03-12"),
        featured: true,
      },
      {
        id: randomUUID(),
        title: "The Science Behind Reflexology: Latest Research Findings",
        slug: "science-behind-reflexology-research",
        excerpt: "Explore recent scientific studies that validate the therapeutic benefits of reflexology for various health conditions...",
        content: "Recent scientific research has provided valuable insights into how reflexology works and its effectiveness...",
        category: "Research",
        readTime: 6,
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        publishedAt: new Date("2024-03-08"),
        featured: false,
      }
    ];

    sampleBlogPosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });

    // Sample testimonials
    const sampleTestimonials: Testimonial[] = [
      {
        id: randomUUID(),
        clientName: "Sarah L.",
        clientInitials: "SL",
        clientTitle: "Marketing Executive",
        rating: 5,
        content: "I've been dealing with chronic migraines for years, and traditional treatments weren't helping. After just three reflexology sessions with Nafis, I noticed a significant reduction in both frequency and intensity. I'm now a regular client!",
        featured: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "Maria R.",
        clientInitials: "MR",
        clientTitle: "Registered Nurse",
        rating: 5,
        content: "As someone who's on my feet all day as a nurse, I was skeptical about foot massage helping my back pain. But the deep tissue reflexology sessions have been life-changing. My posture is better and the chronic pain is gone!",
        featured: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "James K.",
        clientInitials: "JK",
        clientTitle: "Software Engineer",
        rating: 5,
        content: "I was going through a very stressful period at work and couldn't sleep. The relaxation reflexology sessions not only helped me unwind but also improved my sleep quality dramatically. I feel like a new person!",
        featured: true,
        createdAt: new Date(),
      }
    ];

    sampleTestimonials.forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id, 
      createdAt: new Date() 
    };
    this.bookings.set(id, booking);
    return booking;
  }

  // Contact Messages
  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = { 
      ...insertMessage, 
      id, 
      createdAt: new Date() 
    };
    this.contactMessages.set(id, message);
    return message;
  }

  // Blog Posts
  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime()
    );
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.featured)
      .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = { 
      ...insertPost, 
      id, 
      publishedAt: new Date() 
    };
    this.blogPosts.set(id, post);
    return post;
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values())
      .filter(testimonial => testimonial.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { 
      ...insertTestimonial, 
      id, 
      createdAt: new Date() 
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  // Newsletter
  async getNewsletterSubscribers(): Promise<import("@shared/schema").NewsletterSubscriber[]> {
    return Array.from(this.newsletterSubscribers.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createNewsletterSubscriber(subscriber: import("@shared/schema").InsertNewsletterSubscriber): Promise<import("@shared/schema").NewsletterSubscriber> {
    const id = randomUUID();
    const record: import("@shared/schema").NewsletterSubscriber = { ...subscriber, id, createdAt: new Date() };
    this.newsletterSubscribers.set(id, record);
    return record;
  }

  // Gift Certificates
  async getGiftCertificates(): Promise<import("@shared/schema").GiftCertificate[]> {
    return Array.from(this.giftCertificates.values()).sort(
      (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getGiftCertificateByCode(code: string): Promise<import("@shared/schema").GiftCertificate | undefined> {
    return Array.from(this.giftCertificates.values()).find(g => g.code === code);
    }

  async createGiftCertificate(insertGift: import("@shared/schema").InsertGiftCertificate): Promise<import("@shared/schema").GiftCertificate> {
    const id = randomUUID();
    const code = insertGift.code && insertGift.code.trim().length > 0 ? insertGift.code : this.generateGiftCode();
    const gift: import("@shared/schema").GiftCertificate = {
      ...insertGift,
      id,
      code,
      redeemed: false,
      createdAt: new Date(),
    } as any;
    this.giftCertificates.set(id, gift);
    return gift;
  }

  private generateGiftCode(): string {
    return Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
}

export const storage = new MemStorage();
