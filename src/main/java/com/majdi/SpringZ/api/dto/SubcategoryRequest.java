package com.majdi.SpringZ.api.dto;

/**
 * Subcategory create/update request.
 */
public record SubcategoryRequest(
        String title,
        String description,
        Long categoryId
) {
}
