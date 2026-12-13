import classNames from 'classnames'
import PropTypes from 'prop-types'
import { useId } from 'react'
import Icon from '../Icon/Icon'
import './DataTable.scss'

/**
 * A data table with real header cells, a caption, optional sortable columns and
 * a keyboard-focusable scroll area for narrow screens.
 *
 * columns: [{ key, header, render?(row), sortable?, align?: 'left' | 'right', rowHeader? }]
 * sort: { key, direction: 'asc' | 'desc' }, controlled by the parent through onSortChange(key)
 */
const DataTable = ({
  caption,
  columns,
  rows,
  getRowKey,
  sort,
  onSortChange,
  captionVisible = false,
}) => {
  const captionId = useId()
  return (
    <div className="ds-table-wrap" role="region" aria-labelledby={captionId} tabIndex={0}>
      <table className="ds-table">
        <caption id={captionId} className={captionVisible ? 'ds-table__caption' : 'ds-sr-only'}>
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const isSorted = sort?.key === column.key
              let ariaSort
              if (column.sortable) {
                if (!isSorted) ariaSort = 'none'
                else ariaSort = sort.direction === 'asc' ? 'ascending' : 'descending'
              }
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={ariaSort}
                  className={classNames(
                    'ds-table__cell',
                    `ds-table__cell--${column.align ?? 'left'}`,
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="ds-table__sort"
                      onClick={() => onSortChange(column.key)}
                    >
                      {column.header}
                      {isSorted ? (
                        <Icon
                          name={sort.direction === 'asc' ? 'chevron-up' : 'chevron-down'}
                          size={16}
                        />
                      ) : null}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)}>
              {columns.map((column) => {
                const content = column.render ? column.render(row) : row[column.key]
                const className = classNames(
                  'ds-table__cell',
                  `ds-table__cell--${column.align ?? 'left'}`,
                )
                return column.rowHeader ? (
                  <th key={column.key} scope="row" className={className}>
                    {content}
                  </th>
                ) : (
                  <td key={column.key} className={className}>
                    {content}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

DataTable.propTypes = {
  caption: PropTypes.string.isRequired,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      render: PropTypes.func,
      sortable: PropTypes.bool,
      align: PropTypes.oneOf(['left', 'right']),
      rowHeader: PropTypes.bool,
    }),
  ).isRequired,
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  getRowKey: PropTypes.func.isRequired,
  sort: PropTypes.shape({
    key: PropTypes.string.isRequired,
    direction: PropTypes.oneOf(['asc', 'desc']).isRequired,
  }),
  onSortChange: PropTypes.func,
  captionVisible: PropTypes.bool,
}

export default DataTable
