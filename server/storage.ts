import { type Contact, type InsertContact, type Volunteer, type InsertVolunteer, type Donation, type InsertDonation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Contact methods
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  // Volunteer methods
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getVolunteers(): Promise<Volunteer[]>;
  
  // Donation methods
  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonations(): Promise<Donation[]>;
  updateDonationStatus(id: string, status: string, paymentRef?: string): Promise<Donation | undefined>;
  updateDonationStatusByPaymentRef(paymentRef: string, status: string): Promise<Donation | undefined>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact>;
  private volunteers: Map<string, Volunteer>;
  private donations: Map<string, Donation>;

  constructor() {
    this.contacts = new Map();
    this.volunteers = new Map();
    this.donations = new Map();
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
      phone: insertContact.phone || null,
      interest: insertContact.interest || null,
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const id = randomUUID();
    const volunteer: Volunteer = {
      ...insertVolunteer,
      id,
      createdAt: new Date(),
      skills: insertVolunteer.skills || null,
      availability: insertVolunteer.availability || null,
      experience: insertVolunteer.experience || null,
    };
    this.volunteers.set(id, volunteer);
    return volunteer;
  }

  async getVolunteers(): Promise<Volunteer[]> {
    return Array.from(this.volunteers.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = {
      ...insertDonation,
      id,
      status: "pending",
      createdAt: new Date(),
      purpose: insertDonation.purpose || null,
      paymentRef: insertDonation.paymentRef || null,
    };
    this.donations.set(id, donation);
    return donation;
  }

  async getDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async updateDonationStatus(id: string, status: string, paymentRef?: string): Promise<Donation | undefined> {
    const donation = this.donations.get(id);
    if (!donation) return undefined;
    
    const updatedDonation: Donation = {
      ...donation,
      status,
      paymentRef: paymentRef || donation.paymentRef,
    };
    this.donations.set(id, updatedDonation);
    return updatedDonation;
  }

  async updateDonationStatusByPaymentRef(paymentRef: string, status: string): Promise<Donation | undefined> {
    for (const donation of this.donations.values()) {
      if (donation.paymentRef === paymentRef) {
        const updatedDonation: Donation = {
          ...donation,
          status,
        };
        this.donations.set(donation.id, updatedDonation);
        return updatedDonation;
      }
    }
    return undefined;
  }
}

export const storage = new MemStorage();
