import { db } from "@db";
import * as schema from "@shared/schema";
import { eq } from "drizzle-orm";

export const storage = {
  // User operations
  getUserById: async (id: number) => {
    return await db.query.users.findFirst({
      where: eq(schema.users.id, id)
    });
  },
  
  getUserByEmail: async (email: string) => {
    return await db.query.users.findFirst({
      where: eq(schema.users.email, email)
    });
  },
  
  createUser: async (userData: schema.InsertUser) => {
    const result = await db.insert(schema.users).values(userData).returning();
    return result[0];
  },
  
  // Application operations
  getApplicationById: async (id: number) => {
    return await db.query.applications.findFirst({
      where: eq(schema.applications.id, id),
      with: {
        user: true,
        property: true,
        financialInfo: true,
        financialHistory: true
      }
    });
  },
  
  getApplicationsByUserId: async (userId: number) => {
    return await db.query.applications.findMany({
      where: eq(schema.applications.userId, userId),
      with: {
        user: true,
        property: true
      }
    });
  },
  
  createApplication: async (applicationData: any) => {
    // Create user first
    const userData = {
      firstName: applicationData.contactInfo.firstName,
      lastName: applicationData.contactInfo.lastName,
      email: applicationData.contactInfo.email,
      phoneNumber: applicationData.contactInfo.phoneNumber,
      appliedBefore: applicationData.contactInfo.appliedBefore === "yes",
      dateOfBirth: applicationData.disclaimer?.dateOfBirth || null,
      ssn: applicationData.disclaimer?.ssn || null,
      residentialAddress: applicationData.occupancy?.residentialAddress || null,
      agreedToTerms: applicationData.disclaimer?.agreedToTerms || false
    };
    
    const user = await db.insert(schema.users).values(userData).returning();
    const userId = user[0].id;
    
    // Create property
    const propertyData = {
      userId: userId,
      estimatedValue: applicationData.propertyDetails?.estimatedValue || null,
      mortgageBalance: applicationData.propertyDetails?.mortgageBalance || null,
      propertyType: applicationData.propertyDetails?.propertyType || null,
      address: applicationData.address?.address || null,
      usage: applicationData.occupancy?.usage || null
    };
    
    const property = await db.insert(schema.properties).values(propertyData).returning();
    const propertyId = property[0].id;
    
    // Create financial info
    const financialInfoData = {
      userId: userId,
      creditScore: applicationData.financialInfo?.creditScore || null,
      hasLatePayments: applicationData.financialInfo?.hasLatePayments === "yes"
    };
    
    const financialInfo = await db.insert(schema.financialInfo).values(financialInfoData).returning();
    const financialInfoId = financialInfo[0].id;
    
    // Create financial history
    const financialHistoryData = {
      userId: userId,
      hadForeclosures: applicationData.financialHistory?.hadForeclosures === "yes",
      filedBankruptcy: applicationData.financialHistory?.filedBankruptcy === "yes",
      madeModifications: applicationData.financialHistory?.madeModifications === "yes"
    };
    
    const financialHistory = await db.insert(schema.financialHistory).values(financialHistoryData).returning();
    const financialHistoryId = financialHistory[0].id;
    
    // Finally, create the application
    const application = await db.insert(schema.applications).values({
      userId: userId,
      propertyId: propertyId,
      financialInfoId: financialInfoId,
      financialHistoryId: financialHistoryId,
      status: "pending",
      currentStep: 7, // Completed up to disclaimer
      formData: applicationData
    }).returning();
    
    return application[0];
  },
  
  updateApplication: async (id: number, data: any) => {
    const result = await db.update(schema.applications)
      .set({
        currentStep: data.currentStep || undefined,
        formData: data.formData || undefined,
        updatedAt: new Date()
      })
      .where(eq(schema.applications.id, id))
      .returning();
    return result[0];
  }
};
