import React from 'react';

import { Table as TableStyles } from './styles';

const Table = ({ data, columns }) => (
    <TableStyles>
        <table>
            <thead>
                <tr>
                    {
                        columns.map((column, i) => {
                            const key = !!column ? i : column;
                            return (
                                typeof column === 'string' && !!column ? (
                                    <td className="col-head" key={key}><span className='Table__title'>{column}</span></td>
                                ) : (<td key={key}>{column}</td>)
                            );
                        })
                    }
                </tr>
            </thead>
            <tbody>
                {!!data?.length && (
                    data.map(({ id, elements }) => (
                        <tr key={id}>
                            {
                                elements.map(({ id: uuid, element }) => (
                                    <td key={uuid}>{typeof element === 'string' || typeof element === 'number' ? <span className="Table__text">{element}</span> : element}</td>
                                ))
                            }
                        </tr>
                    )
                    ))
                }
                {
                    (!data?.length) && (
                        <tr style={{ height: '40vh' }}>
                            <td colSpan={columns?.length} style={{ textAlign: 'center' }}>
                                <span className="Table__text">No data found</span>
                            </td>
                        </tr>
                    )
                }
            </tbody>
        </table>
    </TableStyles>
);

export default Table;