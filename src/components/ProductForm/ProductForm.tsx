import React, { useState } from 'react';
import { Input, Textarea, Select, Button } from '../UI';
import { categories } from '@/lib/data';
import { addProduct } from '@/lib/api';
import { CreateProductDto } from '@/types';

interface Props {
  sellerId: string;
}

const ProductForm: React.FC<Props> = ({ sellerId }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [categoryId, setCategoryId] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !categoryId) return;

    const formData = new FormData();
    const slug = name.toLowerCase().replace(/\s+/g, '-');

    const dto: CreateProductDto = {
      name,
      description,
      price,
      categoryId,
      sellerId,
      slug,
    };

    Object.entries(dto).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    if (file) formData.append('image', file);

    setLoading(true);
    try {
      const res = await addProduct(formData);
      setMessage('Product added successfully!');
    } catch (err: any) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <Input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </Select>
      <Input type="file" accept="image/*" onChange={(e) => e.target.files && setFile(e.target.files[0])} />
      <Button type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Add Product'}</Button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default ProductForm;
