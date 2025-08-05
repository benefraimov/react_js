import React, { useState, useEffect } from 'react';
import styles from './ProductFormEdit.module.css';
import { fetchItems, updateItem } from '../../api/items';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductFormEdit() {
	const { id } = useParams();
	const [form, setForm] = useState({ name: '', price: '', category: '' });
	const navigate = useNavigate();

	useEffect(() => {
		(async () => {
			try {
				const data = await fetchItems();
        // console.log("data from server: ", data)
				const prod = data.find((p) => p._id === id);
        // console.log("product from server by id: ", prod)
				if (!prod) throw new Error();
				setForm({ name: prod.name, price: prod.price, category: prod.category });
			} catch {
				toast.error('שגיאה בטעינת נתונים');
			}
		})();
	}, [id]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await updateItem(id, form);
			toast.success('עודכן בהצלחה');
			navigate('/');
		} catch {
			toast.error('שגיאה בעדכון');
		}
	};

	return (
		<form className={styles.form} onSubmit={handleSubmit}>
			<h2>ערוך מוצר</h2>
			<label>
				שם:
				<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
			</label>
			<label>
				מחיר:
				<input type='number' value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
			</label>
			<label>
				קטגוריה:
				<input type='text' value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
			</label>
			<button type='submit'>שמור</button>
		</form>
	);
}
