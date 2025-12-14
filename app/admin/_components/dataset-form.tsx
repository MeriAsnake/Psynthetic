'use client'

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { Dataset } from "@/types/dataset.type";
import { datasetFormSchema, type DatasetFormValues } from "@/lib/validators/dataset";
import ZipFileUploader from "@/components/zip-file-uploader";
import SingleFileUploader from "@/components/single-file-uploader";
import { useEffect } from "react";

interface DatasetFormProps {
    onSubmit: (data: DatasetFormValues) => Promise<void>
    isSubmitting: boolean;
    defaultValues?: Dataset
}


const CATEGORIES = ['Physics', "Engineering", "Chemistry", "Mathematics"]

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced", "Expert"]

export function DatasetForm({ onSubmit, isSubmitting, defaultValues }: DatasetFormProps) {
    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        watch
    } = useForm<DatasetFormValues>({
        resolver: zodResolver(datasetFormSchema),
        defaultValues: {
            title: defaultValues?.title || "",
            description: defaultValues?.description || "",
            price_cents: defaultValues?.price_cents || 0,
            category: defaultValues?.category || "",
            difficulty: defaultValues?.difficulty || "",
            size_gb: defaultValues?.size_gb || 0,
            file_count: defaultValues?.file_count || 0,
            download_filename: defaultValues?.download_filename || "",
            is_active: defaultValues?.is_active || true,
            sample_1_url: defaultValues?.sample_1_url,
            sample_2_url: defaultValues?.sample_2_url
        }
    })

    useEffect(() => {
        if (defaultValues) {
            reset({
                ...defaultValues
            })
        }
    }, [defaultValues])

    const title = watch('title')
    const description = watch('description')
    const size = watch('size_gb')
    const file_count = watch('file_count')
    const download_filename = watch('download_filename')
    const category = watch('category');
    const difficulty = watch('difficulty');
    const is_active = watch('is_active');
    const price_cents = watch("price_cents");
    const sample_1_url = watch("sample_1_url")
    const sample_2_url = watch("sample_2_url")

    const handleDatasetAdd = async (data: DatasetFormValues) => {
        await onSubmit(data)
        reset()
    }
    const handlePriceChange = (value: string) => {
        const dollars = Number.parseFloat(value) || 0
        setValue('price_cents', Math.round(dollars * 100), { shouldValidate: true })
    }

    return (
        <form onSubmit={handleSubmit(handleDatasetAdd)} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
                {/* Title */}
                <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="title">
                        Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                        id="title"
                        value={title}
                        onChange={(e) => {
                            setValue('title', e.target.value, { shouldValidate: true })
                        }}
                        placeholder="Enter title to the dataset"
                        disabled={isSubmitting}
                    />
                    {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                </div>

                {/* Description */}
                <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="description">
                        Description <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => {
                            setValue('description', e.target.value, { shouldValidate: true })
                        }}
                        placeholder="Describe the dataset. its contents, and use cases..."
                        rows={4}
                        disabled={isSubmitting}
                    />
                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                </div>

                {/* Category */}
                <div className="space-y-2">
                    <Label htmlFor="category">
                        Category <span className="text-destructive">*</span>
                    </Label>
                    <Select
                        value={category}
                        onValueChange={(value) => setValue('category', value, { shouldValidate: true })}
                        disabled={isSubmitting}
                    >
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            {
                                CATEGORIES.map(category => (
                                    <SelectItem key={category} value={category}>
                                        {category}
                                    </SelectItem>
                                ))
                            }
                        </SelectContent>
                    </Select>
                    {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
                </div>

                {/* Difficultty */}
                <div className="space-y-2">
                    <Label htmlFor="difficulty">
                        Difficulty <span className="text-destructive">*</span>
                    </Label>
                    <Select
                        value={difficulty}
                        onValueChange={(value) => setValue('difficulty', value, { shouldValidate: true })}
                        disabled={isSubmitting}
                    >
                        <SelectTrigger id="difficulty">
                            <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                            {
                                DIFFICULTIES.map(diff => (
                                    <SelectItem key={diff} value={diff}>
                                        {diff}
                                    </SelectItem>
                                ))
                            }
                        </SelectContent>
                    </Select>
                    {errors.difficulty && <p className="text-sm text-destructive">{errors.difficulty.message}</p>}
                </div>

                {/* Price */}
                <div className="space-y-2">
                    <Label htmlFor="price">
                        Price (USD) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={(price_cents / 100).toFixed(2)}
                        onChange={(e) => handlePriceChange(e.target.value)}
                        placeholder="0.00"
                        disabled={isSubmitting}
                    />
                    {errors.price_cents && <p className="text-sm text-destructive">{errors.price_cents.message}</p>}
                </div>


                <div className=" space-y-2 ">
                    <Label htmlFor="active" className="cursor-pointer">
                        Active (visibile to customers)
                    </Label>
                    <Switch
                        id="active"
                        checked={is_active}
                        onCheckedChange={(checked) => setValue("is_active", checked)}
                        disabled={isSubmitting}
                    />
                </div>
                {/* Download URL  */}
                <div onClick={(e) => e.stopPropagation()} className=" flex flex-col sm:col-span-2">
                    <ZipFileUploader
                        onDownlodUrlChange={(value: string) => {
                            setValue('download_filename', value, { shouldValidate: true })
                        }}
                        onFileSizeChange={(value: number) => {
                            setValue('size_gb', value, { shouldValidate: true })
                        }}
                        onFileCountChange={(value: number) => {
                            setValue('file_count', value, { shouldValidate: true })
                        }}
                        category={category}
                    />
                    {download_filename && <span className="text-sm italic text-accent">Dowload URL {download_filename}</span>}
                    {file_count && <span className="text-sm italic text-accent">Number of Files {file_count}</span>}
                    {size && <span className="text-sm italic text-accent">File Size {size}</span>}
                    {errors.download_filename && (
                        <p className="text-sm text-destructive">
                            {errors.download_filename.message}
                        </p>
                    )}
                    {errors.file_count && (
                        <p className="text-sm text-destructive">
                            {errors.file_count.message}
                        </p>
                    )}
                    {errors.size_gb && (
                        <p className="text-sm text-destructive">
                            {errors.size_gb.message}
                        </p>
                    )}
                </div>
                <div onClick={(e) => e.stopPropagation()} className=" flex flex-col sm:col-span-2">
                    <SingleFileUploader
                        onUrlChange={(value: string) => {
                            setValue('sample_1_url', value, { shouldValidate: true })
                        }}
                        bucket="dataset-samples"
                        label="Upload file for sample 1"
                    />
                    {sample_1_url && <span className="text-sm italic text-accent">Dowload URL {sample_1_url}</span>}
                    {errors.sample_1_url && (
                        <p className="text-sm text-destructive">
                            {errors.sample_1_url.message}
                        </p>
                    )}
                </div>
                <div onClick={(e) => e.stopPropagation()} className=" flex flex-col sm:col-span-2">
                    <SingleFileUploader
                        onUrlChange={(value: string) => {
                            setValue('sample_2_url', value, { shouldValidate: true })
                        }}
                        bucket="dataset-samples"
                        label="Upload file for sample 2"
                    />
                    {sample_2_url && <span className="text-sm italic text-accent">Dowload URL {sample_2_url}</span>}
                    {errors.sample_2_url && (
                        <p className="text-sm text-destructive">
                            {errors.sample_2_url.message}
                        </p>
                    )}
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t col-span-2">
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : defaultValues ? "Update Dataset" : "Create Dataset"}
                    </Button>
                </div>
            </div>
        </form>

    )
}