'use client'

import React from 'react'

interface GenericTableProps {
    headers: string[]
    rows: string[][]
}

/**
 * GenericTable component for rendering data tables with consistent styling.
 * Features special styling for 3-column comparison tables.
 * 
 * @param headers - Array of header labels
 * @param rows - 2D array of row data
 */
export function GenericTable({ headers, rows }: GenericTableProps) {
    return (
        <div className="overflow-x-auto w-full mt-8 mb-8">
            <table className="w-full min-w-[800px] border-collapse bg-white shadow-sm">
                <thead>
                    <tr className="bg-neutral-900 text-white">
                        {headers.map((h, i) => (
                            <th
                                key={i}
                                className={`p-6 text-left text-sm font-bold uppercase tracking-wider ${i > 0 ? 'border-l border-neutral-700' : ''} ${i === headers.length - 1 && headers.length === 3 ? 'bg-red-700 border-l-red-800' : ''}`}
                            >
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, idx) => (
                        <tr key={idx} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                            {row.map((cell, cIdx) => (
                                <td
                                    key={cIdx}
                                    className={`p-6 ${cIdx === 0 ? 'text-neutral-900 font-bold' : 'text-neutral-600'} ${cIdx < row.length - 1 ? 'border-r border-neutral-100' : ''} ${cIdx === row.length - 1 && row.length === 3 ? 'bg-red-50/10 font-medium border-l-4 border-l-transparent hover:border-l-red-600 transition-all text-neutral-900' : ''}`}
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
