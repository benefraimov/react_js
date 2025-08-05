import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import styles from './Profile.module.css';
import { logoutUserThunk } from '../../app/slices/usersSlice';

const Profile = () => {
	const dispatch = useDispatch();
	const { userInfo, userToken, statusProfile, error } = useSelector((state) => state.user);
	const navigate = useNavigate();

	useEffect(() => {
		if (!userToken) {
			toast.info('Please Login.');
			navigate('/login');
		} else if (!userInfo && statusProfile === 'idle') {
			dispatch(getUserProfileThunk());
		}
	}, [userInfo, userToken, statusProfile, navigate, dispatch]);

	useEffect(() => {
		if (statusProfile === 'failed' && error) {
			toast.error('Error loading profile, please reconnect');
			dispatch(logoutUserThunk());
		}
	}, [statusProfile, error, dispatch]);

	const handleLogout = () => {
		dispatch(logoutUserThunk());
		toast.info('Logout Success');
		navigate('/login');
	};

	return (
		<div className={styles.profileContainer}>
			<h2>User Profile</h2>
			<div className={styles.profileDetails}>
				<p>
					<strong>User Name: </strong> {userInfo?.username}
				</p>
				<p>
					<strong>Email: </strong> {userInfo?.email}
				</p>
			</div>
			<button onClick={handleLogout}>Logout</button>
		</div>
	);
};

export default Profile;
