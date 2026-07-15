'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { categories, listings } from '@/lib/db/schema'
import { desc, eq, ilike, and } from 'drizzle-orm'
import { headers } from 'next/headers'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user?.id || null
}

export async function getCategories() {
  return db
    .select()
    .from(categories)
    .orderBy(categories.displayOrder)
}

export async function getFeaturedListings() {
  return db
    .select({
      id: listings.id,
      title: listings.title,
      price: listings.price,
      location: listings.location,
      views: listings.views,
      featured: listings.featured,
      status: listings.status,
      categoryId: listings.categoryId,
    })
    .from(listings)
    .where(and(eq(listings.featured, true), eq(listings.status, 'active')))
    .orderBy(desc(listings.createdAt))
    .limit(8)
}

export async function searchListings(query: string, categoryId?: string) {
  const conditions = [eq(listings.status, 'active')]
  if (query) conditions.push(ilike(listings.title, `%${query}%`))
  if (categoryId) conditions.push(eq(listings.categoryId, categoryId))

  return db
    .select({
      id: listings.id,
      title: listings.title,
      price: listings.price,
      location: listings.location,
      views: listings.views,
      featured: listings.featured,
      status: listings.status,
      categoryId: listings.categoryId,
      createdAt: listings.createdAt,
    })
    .from(listings)
    .where(and(...conditions))
    .orderBy(desc(listings.createdAt))
    .limit(20)
}

export async function getListingById(id: string) {
  const userId = await getUserId()

  const [listing] = await db
    .select()
    .from(listings)
    .where(eq(listings.id, id))

  if (listing && listing.status === 'active') {
    // Increment views
    await db
      .update(listings)
      .set({ views: listing.views + 1 })
      .where(eq(listings.id, id))
  }

  return listing
}

export async function getUserListings() {
  const userId = await getUserId()
  if (!userId) throw new Error('Unauthorized')

  return db
    .select()
    .from(listings)
    .where(eq(listings.userId, userId))
    .orderBy(desc(listings.createdAt))
}
