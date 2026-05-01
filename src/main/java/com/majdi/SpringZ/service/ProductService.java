package com.majdi.SpringZ.service;

import com.majdi.SpringZ.model.Product;

import java.util.List;

public interface ProductService {
    Product createProduct(Product product);

    List<Product> getAllProducts();

    Product getProductByID(Long id);

    Product updateProduct(Product product);

    void deleteProduct(Long id);

    List<Product> getAllById(List<Long> ids);
}
