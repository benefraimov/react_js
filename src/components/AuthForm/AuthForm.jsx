import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import styles from './AuthForm.module.css';
import { loginUserThunk, registerUserThunk } from '../../app/slices/usersSlice';

const AuthForm = ({ type }) => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [username, setUsername] = useState(''); // רק להרשמה
	const dispatch = useDispatch();
	const { statusAuth, error, userInfo } = useSelector((state) => state.user);
	const navigate = useNavigate();

	const isLogin = type === 'login'; // if(login) ? true : false

	useEffect(() => {
		if (statusAuth === 'success' && userInfo) {
			toast.success(`Welcome ${userInfo.username}`);
			navigate('/');
		}
		if (statusAuth === 'failed' && error) {
			toast.error(error);
		}
	}, [statusAuth, error, userInfo, navigate]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isLogin) {
			dispatch(loginUserThunk({ email, password }));
		} else {
			dispatch(registerUserThunk({ username, email, password }));
		}
	};

	return (
		<div className={styles.authContainer}>
			<h2>{isLogin ? 'התחברות' : 'הרשמה'}</h2>
			<form onSubmit={handleSubmit}>
				{!isLogin && (
					<div className={styles.formGroup}>
						<label htmlFor='username'>שם משתמש:</label>
						<input type='text' id='username' value={username} onChange={(e) => setUsername(e.target.value)} required />
					</div>
				)}
				<div className={styles.formGroup}>
					<label htmlFor='email'>אימייל:</label>
					<input type='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
				</div>
				<div className={styles.formGroup}>
					<label htmlFor='password'>סיסמה:</label>
					<input type='password' id='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
				</div>
				<button type='submit'>{isLogin ? 'התחבר' : 'הירשם'}</button>
			</form>
			<div className={styles.authSwitch}>
				{isLogin ? (
					<p>
						אין לך עדיין חשבון? <a onClick={() => navigate('/register')}>הירשם</a>
					</p>
				) : (
					<p>
						יש לך חשבון? <a onClick={() => navigate('/login')}>התחבר</a>
					</p>
				)}
			</div>
		</div>
	);
};

export default AuthForm;
