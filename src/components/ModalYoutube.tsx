"use client";
import React, { useState } from "react";

const ModalYoutube = ({ isOpen }: any) => {

    return (
        <>
            <section className="flex select-auto z-[9999] justify-center items-start pt-[50px] bg-[#B7B7B7CC] fixed h-full w-full left-0 bottom-0">
                <span className="w-full h-full absolute" onClick={() => isOpen(false)}></span>
                <div style={{pointerEvents: 'all'}} className="bg-[#212121]  h-[327px] bg-[#626262] z-[99999999] relative h-[304px] md:max-w-[640px] w-full text-center text-[#fff] p-5 md:w-4/5 shadow-[2px_8px_23px_3px_rgba(0,0,0,0.2)] w-auto overflow-visible max-w-full max-h-full rounded-none">
                <iframe width="560" height="315" className="w-full h-full pr-[20px]" src="https://www.youtube.com/embed/oFb5dYXux4o" title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>

                    <button role="button" aria-label="Close" className="absolute text-xs font-bold right-2 top-5 text-[#000000] hover:bg-[#000000] hover:text-[#ffffff] border px-2 py-0.5 border-solid border-[#F4B457] border-[#f4b457]" onClick={() => isOpen(false)}>
                        X
                    </button>
                </div>
            </section>
        </>
    );
};

export default ModalYoutube;
