import { create } from "zustand";

export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
    createProduct: async (newProduct) => {
        if (!newProduct.name || !newProduct.image || !newProduct.price) {
            return { success: false, message: "please fill all fields" };
        }
        try {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProduct),
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                return { success: false, message: err.message || "Failed to create product" };
            }
            const data = await res.json();
            set((state) => ({ products: [...state.products, data.data] }));
            return { success: true, message: "Product created successfully" };
        } catch (e) {
            return { success: false, message: String(e) };
        }
    },
    fetchProducts: async () => {
        const res = await fetch("/api/products");
        const data = await res.json();
        set({ products: data.data });
    },

    deleteProduct: async (pid) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE",
        });
        const data = await res.json();
        if(!data.success) return { success: false, message: data.message};

        //update the ui immediately after deletion without needing to refetch the page
        set(state => ({ products: state.products.filter(product => product._id !==pid) }));
        return { success: true, message: data.message};
        },


        
        updateProduct: async (pid, updatedProduct) => {
            const res = await fetch(`/api/products/${pid}`, {
               method: "PUT",
               headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedProduct), 
            });
            const data = await res.json();
            if (!data.success) {
                return { success: false, message: data.message };
            }
            // Update the UI immediately after successful update
            set(state => ({
                products: state.products.map(product => product._id === pid ? { ...product, ...updatedProduct } : product)
            }));
            return {
                success: true,
                message: data.message || "Product updated successfully",
            };
        }
}));
