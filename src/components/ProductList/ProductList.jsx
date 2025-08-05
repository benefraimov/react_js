import { useEffect, useState } from 'react';
import styles from './ProductList.module.css';
import ConfirmModal from '../ConfirmModal/ConfirmModal';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { changeStatus, deleteItemThunk, getItemsThunk } from '../../app/slices/itemsSlice';

export default function ProductList() {
	const [toDelete, setToDelete] = useState(null);
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { items, statusFetch, error, statusDelete, statusCreate } = useSelector((state) => state.item);

	useEffect(() => {
		if (statusCreate === 'success') {
			toast.success('נוצר מוצר בהצלחה');
		}
		if (statusCreate === 'failed') {
			toast.error('שגיאה ביצירת מוצר');
		}
	}, [statusCreate]);

	useEffect(() => {
		if (statusFetch === 'failed') {
			toast.error('שגיאה בשליפת נתונים');
		}
	}, [statusFetch]);

	useEffect(() => {
		if (statusDelete === 'failed') {
			toast.error('שגיאה בבמחיקת הפריט');
		}
		if (statusDelete === 'success') {
			toast.success('פריט נמחק בהצלחה');
		}
	}, [statusDelete]);

	useEffect(() => {
		if (statusFetch === 'idle') {
			console.log('use effect fetch the items again');
			dispatch(getItemsThunk());
		}
	}, [dispatch, statusFetch]);

	const confirmDelete = (product) => setToDelete(product);

	const handleDelete = async () => {
		dispatch(deleteItemThunk(toDelete._id));
		setToDelete(null);
		dispatch(changeStatus('idle'));
	};

	return (
		<div className={styles.container}>
			<h2>רשימת מוצרים</h2>
			<button onClick={() => navigate('/create')}>צור מוצר חדש</button>
			<ul>
				{items.map((p) => (
					<li key={p._id} className={styles.item}>
						<span>{p.name}</span>
						<div>
							<button onClick={() => navigate(`/edit/${p._id}`)}>עריכה</button>
							<button onClick={() => confirmDelete(p)}>מחיקה</button>
						</div>
					</li>
				))}
			</ul>
			{toDelete && <ConfirmModal message={`האם אתה בטוח שברצונך למחוק את "${toDelete.name}"?`} onConfirm={handleDelete} onCancel={() => setToDelete(null)} />}
		</div>
	);
}
