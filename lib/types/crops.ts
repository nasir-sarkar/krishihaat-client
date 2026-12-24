export type CropFormData = {
    name: string
    category: string
    image: string
    season: string
    description: string
}

export type Crop = CropFormData & {
    _id: string
    isActive: boolean
}
