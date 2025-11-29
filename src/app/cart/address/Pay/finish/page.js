"use client";
import { useSearchParams } from 'next/navigation';
import Button from '@mui/material/Button';

export default function FinishPage() {
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const phone = searchParams.get('phone');
  const address = searchParams.get('address');
  const email = searchParams.get('email');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className='bg-white border border-gray-300 rounded-lg p-6 w-full sm:w-[35rem] shadow-md'>
        <h1 className='text-2xl font-bold text-center mb-6'>تم تأكيد الطلب</h1>
        <p className='text-center text-gray-700 mb-6'>شكراً لك يا {name}! لقد تم استلام معلوماتك وسيتم التواصل معك قريباً.</p>

        <div dir='rtl' className="grid gap-4">
          <div>
            <label className='block mb-1 text-sm'>رمز الدولة</label>
            <select className='w-full border p-3 rounded-md'>
              <option value="+964">العراق</option>
              <option value="+962">الأردن</option>
            </select>
          </div>

          <div>
            <label className='block mb-1 text-sm'>رقم الهاتف</label>
            <input type="number" className="w-full border p-3 rounded-md" placeholder="أدخل رقم الهاتف" />
            <Button  sx={{ marginTop: "1rem" ,  background:"black" , color:"white" }} fullWidth>إرسال رمز التحقق</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
