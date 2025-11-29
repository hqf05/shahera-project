'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function ContactForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', email: '' });
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('orderData');
    if (stored) {
      setOrderData(JSON.parse(stored));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const updatedOrder = {
      ...orderData,
      customer: formData
    };
    localStorage.setItem('orderData', JSON.stringify(updatedOrder));
    const query = new URLSearchParams(formData).toString();
    router.push(`/cart/address/Pay?${query}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image src="/shaheera.svg" width={130} height={84} alt="shaheera" />
            </div>
            <div className="text-sm text-gray-600">متابعة التسوق</div>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center space-x-8">
          <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">1</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm">2</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-bold">3</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">4</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Address Form */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">تفاصيل العنوان</h2>

            <div className="grid gap-6">
              {['name', 'phone', 'address', 'email'].map(field => (
                <div key={field}>
                  <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-2 text-right">
                    {field === 'name' ? 'الاسم الكامل' : field === 'phone' ? 'رقم الهاتف' : field === 'address' ? 'العنوان' : 'البريد الإلكتروني'}
                  </label>
                  <input
                    type="text"
                    id={field}
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-right"
                    placeholder={`أدخل ${field === 'name' ? 'اسمك الكامل' : field === 'phone' ? 'رقم هاتفك' : field === 'address' ? 'عنوانك' : 'بريدك الإلكتروني'}`}
                  />
                </div>
              ))}

              <button
                onClick={handleSubmit}
                className="w-full bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 shadow-lg hover:shadow-xl" style={{cursor:"pointer"}}
              >
                تأكيد العنوان
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-4">مراجعة الطلب</h3>
            {orderData?.items?.map((item, index) => (
              <div key={index} className="flex items-center gap-4 border-b py-4">
                <div className="w-20 h-20 rounded overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1 text-right">
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                  <p className="text-sm text-gray-600">السعر: {item.price.toLocaleString()} IQD</p>
                  <p className="text-sm text-gray-800 font-semibold">المجموع: {item.totalPrice.toLocaleString()} IQD</p>
                </div>
              </div>
            ))}

            {orderData && (
              <div className="text-right mt-6">
                <h3 className="text-xl font-bold">المجموع الكلي: {orderData.total.toLocaleString()} IQD</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
