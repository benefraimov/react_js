import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import ProductList from './components/ProductList/ProductList';
import ProductFormCreate from './components/ProductFormCreate/ProductFormCreate';
import ProductFormEdit from './components/ProductFormEdit/ProductFormEdit';
import 'react-toastify/dist/ReactToastify.css';
import AuthForm from './components/AuthForm/AuthForm';
import Profile from './components/Profile/Profile';
import appStyles from './App.module.css';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import { useDispatch, useSelector } from 'react-redux';
import { getUserProfileThunk } from './app/slices/usersSlice';
import { useEffect } from 'react';

function App() {
	const dispatch = useDispatch();
	const { userToken, userInfo } = useSelector((state) => state.user);

	useEffect(() => {
		if (userToken && !userInfo) {
			dispatch(getUserProfileThunk());
		}
	}, [userToken, userInfo, dispatch]);

	return (
		<BrowserRouter>
			<ToastContainer />
			<nav className={appStyles.navbar}>
				<ul className={appStyles.navList}>
					<li className={appStyles.navItem}>
						<Link to='/'>מוצרים</Link>
					</li>
					{userInfo ? (
						<>
							<li className={appStyles.navItem}>
								<Link to='/profile'>שלום, {userInfo.username}</Link>
							</li>
							<li className={appStyles.navItem}>
								<Link to='/create'>הוסף מוצר</Link>
							</li>
							<li className={appStyles.navItem}>
								<Link to='/profile'>פרופיל</Link>
							</li>
						</>
					) : (
						<>
							<li className={appStyles.navItem}>
								<Link to='/login'>התחבר</Link>
							</li>
							<li className={appStyles.navItem}>
								<Link to='/register'>הירשם</Link>
							</li>
						</>
					)}
				</ul>
			</nav>
			<Routes>
				<Route path='/' element={<ProductList />} />
				<Route path='/login' element={<AuthForm type='login' />} />
				<Route path='/register' element={<AuthForm type='register' />} />

				{/* Private Routes */}
				<Route element={<PrivateRoute />}>
					<Route path='/create' element={<ProductFormCreate />} />
					<Route path='/edit/:id' element={<ProductFormEdit />} />
					<Route path='/profile' element={<Profile />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
