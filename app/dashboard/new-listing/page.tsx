'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import Link from 'next/link'

export default function NewListingPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    location: '',
    images: [] as string[],
  })

  const categories = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'vehicles', label: 'Vehicles' },
    { value: 'furniture', label: 'Furniture' },
    { value: 'fashion', label: 'Fashion' },
    { value: 'sports', label: 'Sports' },
    { value: 'books', label: 'Books' },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCategoryChange = (value: string) => {
    setFormData(prev => ({ ...prev, category: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      // In a real app, you'd upload to cloud storage
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...Array.from(files).map(f => f.name)]
      }))
    }
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else {
      // Submit form
      console.log('Submitting:', formData)
      // Navigate to listing
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Post a New Listing</h1>
        <p className="text-muted-foreground">Share your item with thousands of potential buyers</p>
      </div>

      {/* Progress */}
      <div className="flex gap-4 mb-8">
        {[1, 2].map((s) => (
          <div key={s} className="flex-1">
            <div className={`h-2 rounded-full transition ${
              s <= step ? 'bg-primary' : 'bg-border'
            }`} />
            <p className="text-sm mt-2 text-muted-foreground">Step {s}</p>
          </div>
        ))}
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit}>
          {step === 1 ? (
            // Step 1: Basic Info
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="What are you selling? (e.g., iPhone 15 Pro)"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <Select value={formData.category} onValueChange={handleCategoryChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Price *</label>
                  <Input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="1299"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Location *</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, State"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your item in detail. Include condition, brand, size, etc."
                  rows={5}
                  required
                />
              </div>
            </div>
          ) : (
            // Step 2: Images
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-4">Photos</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                    <p className="font-medium">Click to upload photos</p>
                    <p className="text-sm text-muted-foreground">or drag and drop</p>
                    <p className="text-xs text-muted-foreground mt-2">PNG, JPG, GIF up to 10MB</p>
                  </label>
                </div>
              </div>

              {formData.images.length > 0 && (
                <div>
                  <label className="block text-sm font-medium mb-3">Uploaded Photos</label>
                  <div className="grid grid-cols-3 gap-4">
                    {formData.images.map((image, idx) => (
                      <div key={idx} className="relative bg-muted rounded-lg h-32 flex items-center justify-center group">
                        <span className="text-center text-xs text-muted-foreground break-all px-2">{image}</span>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-2 right-2 bg-destructive text-white p-1 rounded opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
                <p className="font-medium mb-1">Photos matter!</p>
                <p>Good photos increase your chances of selling faster. Upload at least 3 clear photos from different angles.</p>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex gap-3 mt-8">
            {step === 2 && (
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
            )}
            <Link href="/dashboard/listings" className="flex-1">
              <Button variant="outline" className="w-full">
                Cancel
              </Button>
            </Link>
            <Button type="submit" className="flex-1">
              {step === 1 ? 'Continue' : 'Post Listing'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
