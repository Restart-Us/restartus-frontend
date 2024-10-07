import React, { useState, useEffect, useRef } from 'react';
import { plus_jakarta_sans } from "@/app/fonts";

const JobItem = ({ title, numbers, sum = false, forceDecimal = false }: any) => {
  const counterElementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentValue, setCurrentValue] = useState(numbers);

  const isDeciamal = () => {
    return forceDecimal || numbers < 1
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        !isVisible && setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 1, // Change this threshold as needed
      }
    );

    if (counterElementRef.current) {
      observer.observe(counterElementRef.current);
    }

    return () => {
      if (counterElementRef.current) {
        observer.unobserve(counterElementRef.current);
      }
    };
  });



  useEffect(() => {

    if (isVisible) {
      const fromValue = 0; // Start from 0 for the animation
      const toValue = numbers;
      const duration = 2000; // 3 seconds

      const frames = 70;
      const increment = (toValue - fromValue) / (duration / 1000 * frames);
      let updatedValue = fromValue;

      const updateCounter = () => {
        if (updatedValue <= toValue) {
          setCurrentValue(updatedValue);
          updatedValue += increment;
          requestAnimationFrame(updateCounter);
        } else {
          setCurrentValue(toValue);
        }
      };

      updateCounter();
    }

  }, [isVisible]);


  return (
    <li
      ref={counterElementRef}
      className="bg-[#1C1E1F] cursor-pointer job-item w-[45%] justify-start md:justify-start md:place-self-auto m-[5px] p-5 rounded-br-[10px] rounded-t-[10px] rounded-bl-[10px] rounded-[10px_10px_10px_10px]  self-stretch h-auto pb-5 md:pb-0 md:h-[100%] md:w-[23%] lg:w-max-[268px] lg:h-[123px] rounded-[10px] p-[20px] m-[5px] md:mx-0 flex flex-col"
    >
      <p className={`${plus_jakarta_sans.className} text-[#F4B457] text-[21px] md:text-[32px] font-bold`}>
        {isDeciamal() ? currentValue?.toFixed(0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: sum ? 2 : 0 })?.replace(',', '.') : currentValue?.toFixed(3).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: sum ? 2 : 0 })?.replace(',', '.')}
        {sum && '+'}
      </p>
      <h4 className={`${plus_jakarta_sans.className} text-[4.1vw] md:text-lg font-medium text-[#ffffff] mb-2.5`}>{title}</h4>
    </li>
  );
};

export default JobItem;