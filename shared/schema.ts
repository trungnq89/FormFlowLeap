import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// User table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  phoneNumber: text("phone_number").notNull(),
  appliedBefore: boolean("applied_before").default(false),
  dateOfBirth: text("date_of_birth"),
  ssn: text("ssn"),
  residentialAddress: text("residential_address"),
  agreedToTerms: boolean("agreed_to_terms").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Property table
export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  estimatedValue: text("estimated_value"),
  mortgageBalance: text("mortgage_balance"),
  propertyType: text("property_type"),
  address: text("address"),
  usage: text("usage"),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Financial information table
export const financialInfo = pgTable("financial_info", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  creditScore: text("credit_score"),
  hasLatePayments: boolean("has_late_payments").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Financial history table
export const financialHistory = pgTable("financial_history", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  hadForeclosures: boolean("had_foreclosures").default(false),
  filedBankruptcy: boolean("filed_bankruptcy").default(false),
  madeModifications: boolean("made_modifications").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Applications table
export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  propertyId: integer("property_id").references(() => properties.id).notNull(),
  financialInfoId: integer("financial_info_id").references(() => financialInfo.id),
  financialHistoryId: integer("financial_history_id").references(() => financialHistory.id),
  status: text("status").default("pending"),
  currentStep: integer("current_step").default(1),
  formData: json("form_data"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  properties: many(properties),
  financialInfo: many(financialInfo),
  financialHistory: many(financialHistory),
  applications: many(applications)
}));

export const propertiesRelations = relations(properties, ({ one }) => ({
  user: one(users, {
    fields: [properties.userId],
    references: [users.id]
  })
}));

export const financialInfoRelations = relations(financialInfo, ({ one }) => ({
  user: one(users, {
    fields: [financialInfo.userId],
    references: [users.id]
  })
}));

export const financialHistoryRelations = relations(financialHistory, ({ one }) => ({
  user: one(users, {
    fields: [financialHistory.userId],
    references: [users.id]
  })
}));

export const applicationsRelations = relations(applications, ({ one }) => ({
  user: one(users, {
    fields: [applications.userId],
    references: [users.id]
  }),
  property: one(properties, {
    fields: [applications.propertyId],
    references: [properties.id]
  }),
  financialInfo: one(financialInfo, {
    fields: [applications.financialInfoId],
    references: [financialInfo.id]
  }),
  financialHistory: one(financialHistory, {
    fields: [applications.financialHistoryId],
    references: [financialHistory.id]
  })
}));

// Validation schemas
export const userInsertSchema = createInsertSchema(users, {
  firstName: (schema) => schema.min(1, "First name is required"),
  lastName: (schema) => schema.min(1, "Last name is required"),
  email: (schema) => schema.email("Please enter a valid email address"),
  phoneNumber: (schema) => schema.min(10, "Please enter a valid phone number")
});

export const propertyInsertSchema = createInsertSchema(properties);
export const financialInfoInsertSchema = createInsertSchema(financialInfo);
export const financialHistoryInsertSchema = createInsertSchema(financialHistory);
export const applicationInsertSchema = createInsertSchema(applications);

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof userInsertSchema>;

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof propertyInsertSchema>;

export type FinancialInfo = typeof financialInfo.$inferSelect;
export type InsertFinancialInfo = z.infer<typeof financialInfoInsertSchema>;

export type FinancialHistory = typeof financialHistory.$inferSelect;
export type InsertFinancialHistory = z.infer<typeof financialHistoryInsertSchema>;

export type Application = typeof applications.$inferSelect;
export type InsertApplication = z.infer<typeof applicationInsertSchema>;

// Form data schema for client-side validation
export const contactInfoSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  appliedBefore: z.enum(["yes", "no"])
});

export const propertyDetailsSchema = z.object({
  estimatedValue: z.string().min(1, "Estimated property value is required"),
  mortgageBalance: z.string().min(1, "Mortgage balance is required"),
  propertyType: z.string().min(1, "Property type is required")
});

export const financialInfoSchema = z.object({
  creditScore: z.enum(["under-500", "500-539", "540-579", "580+"]),
  hasLatePayments: z.enum(["yes", "no"])
});

export const financialHistorySchema = z.object({
  hadForeclosures: z.enum(["yes", "no"]),
  filedBankruptcy: z.enum(["yes", "no"]),
  madeModifications: z.enum(["yes", "no"])
});

export const addressSchema = z.object({
  address: z.string().min(1, "Property address is required")
});

export const occupancySchema = z.object({
  usage: z.enum(["primary", "secondary", "investment"]),
  residentialAddress: z.string().min(1, "Residential address is required")
});

export const disclaimerSchema = z.object({
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  ssn: z.string().min(9, "Social security number is required"),
  agreedToTerms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms and conditions" })
  })
});

export const applicationFormSchema = z.object({
  contactInfo: contactInfoSchema,
  propertyDetails: propertyDetailsSchema,
  financialInfo: financialInfoSchema,
  financialHistory: financialHistorySchema,
  address: addressSchema,
  occupancy: occupancySchema,
  disclaimer: disclaimerSchema
});

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;
