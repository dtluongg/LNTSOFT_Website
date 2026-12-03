import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom';
import { scrollToSection, smoothScrollToTop } from '@/utils/smoothScroll';
import Navbar from './Navbar';

function MainLayout() {

  const {pathname, hash} = useLocation();

  // Tự động xử lý cuộn trang mỗi khi URL thay đổi 
  useEffect(()=>{
    if(hash){
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        scrollToSection(id, 90);
      }, 100);
      return () => clearTimeout(timer);
    }
    smoothScrollToTop();
  }, [pathname, hash])


  return (
    <div className='min-h-screen bg-background text-body flex flex-col'>
      <Navbar />
      <main className='flex-1'>
        {/* Place for React Router will be render HomePage or another page */}
        <Outlet/>
      </main>
    </div>
  );
}

export default MainLayout