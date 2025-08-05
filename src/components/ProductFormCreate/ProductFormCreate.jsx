import { useState } from 'react';
import styles from './ProductFormCreate.module.css';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createItemThunk } from '../../app/slices/itemsSlice';

export default function ProductFormCreate() {
	const [form, setForm] = useState({ name: '', price: '', category: '' });
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const handleSubmit = async (e) => {
		e.preventDefault();
		dispatch(createItemThunk(form));
		navigate('/');
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<h2>צור מוצר חדש</h2>
			<label>
				שם:
				<input type='text' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
			</label>
			<label>
				מחיר:
				<input type='number' value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
			</label>
			<label>
				קטגוריה:
				<input type='text' value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
			</label>
			<button type='submit'>צור</button>
		</form>
	);
}
