import React from 'react';
import Image from 'next/image';
import { Phone } from '@/types';
import Badge from './Badge';
import Button from './Button';

interface PhoneCardProps {
  phone: Phone;
  isPriority?: boolean;
}

export default function PhoneCard({ phone, isPriority = false }: PhoneCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0
  }).format(phone.price);

  return (
    <article
      aria-label={`${phone.brand} ${phone.name}`}
      className="bg-white rounded-xl border-2 border-slate-100 hover:border-primary transition-colors duration-150 overflow-hidden flex flex-col h-full shadow-xs"
      id={`phone-${phone.id}`}
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full bg-slate-50 flex items-center justify-center p-4">
        <Image
          src={phone.image}
          alt={`${phone.brand} ${phone.name} smartphone`}
          width={400}
          height={400}
          priority={isPriority}
          loading={isPriority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          className="object-contain max-h-[220px] transition-opacity duration-200"
        />
        <div className="absolute top-3 right-3">
          {phone.inStock ? (
            <Badge variant="success" ariaLabel="In stock">In Stock</Badge>
          ) : (
            <Badge variant="error" ariaLabel="Out of stock">Out of Stock</Badge>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
          {phone.brand}
        </span>
        <h3 className="text-lg font-bold text-slate-900 mt-1">
          {phone.name}
        </h3>
        
        {/* Specifications */}
        <ul className="mt-3 space-y-2 text-xs text-slate-600 border-t border-slate-50 pt-3" aria-label="Device specifications">
          <li className="flex justify-between">
            <span className="text-slate-400">Display:</span>
            <span className="font-medium text-slate-800">{phone.specs.display}</span>
          </li>
          <li className="flex justify-between">
            <span className="text-slate-400">Memory:</span>
            <span className="font-medium text-slate-800">{phone.specs.ram} RAM / {phone.specs.storage}</span>
          </li>
          <li className="flex justify-between">
            <span className="text-slate-400">Battery:</span>
            <span className="font-medium text-slate-800">{phone.specs.battery}</span>
          </li>
          <li className="flex justify-between">
            <span className="text-slate-400">Camera:</span>
            <span className="font-medium text-slate-800 truncate max-w-[180px]" title={phone.specs.camera}>
              {phone.specs.camera}
            </span>
          </li>
        </ul>

        {/* Pricing & Call-to-Action */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">Colombo Cash Price</span>
            <span className="text-xl font-extrabold text-slate-900 font-sans tracking-tight">
              {formattedPrice}
            </span>
          </div>
          
          {phone.inStock ? (
            <a
              href={`mailto:sales@mobilezone.lk?subject=Inquiry: ${phone.brand} ${phone.name}&body=Hi MobileZone Colombo, I am interested in purchasing the ${phone.brand} ${phone.name} priced at ${formattedPrice}. Please let me know the availability.`}
              className="inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-150 min-h-[40px] px-3.5 text-xs bg-primary text-white hover:bg-primary-dark select-none text-center"
              aria-label={`Inquire about ${phone.brand} ${phone.name}`}
            >
              Enquire
            </a>
          ) : (
            <span
              className="inline-flex items-center justify-center font-semibold rounded-lg min-h-[40px] px-3.5 text-xs border border-slate-200 text-slate-300 select-none cursor-not-allowed text-center"
              aria-label={`${phone.brand} ${phone.name} is currently out of stock`}
            >
              Sold Out
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
