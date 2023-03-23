import React from 'react';

import { Table as TableStyles } from './styles';

const Table = ({ data, columns }) => (
    <TableStyles>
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
            {!!data && (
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
                (!data) && (
                    <tr>
                        <td colSpan={columns?.length} style={{ textAlign: 'center' }}>
                            No data found
                        </td>
                    </tr>
                )
            }
        </tbody>
    </TableStyles>
);

export default Table;