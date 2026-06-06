
export const Head = ({ children, className, ...rest }) => {
  return (
    <thead
      className={`w-full text-gray-primary bg-gray-table ${className}`}
      {...rest}
    >
      {children}
    </thead>
  );
};

export const Body = ({ children, className, ...rest }) => {
  return (
    <tbody className={`w-full ${className}`} {...rest}>
      {children}
    </tbody>
  );
};

export const Row = ({ children, className, isFetching, ...rest }) => {
  return (
    <tr
      className={`w-full border-b border-gray-200 bg-white ${
        isFetching ? 'text-gray-400' : 'text-black'
      } isF ${className}`}
      {...rest}
    >
      {children}
    </tr>
  );
};

export const Th = ({ children, className, ...rest }) => {
  return (
    <th
      className={`first:rounded-tl-xl last:rounded-tr-xl text-left px-5 py-2 border-b-2  bg-gray-100 text-xs font-medium text-gray-700 uppercase tracking-wider ${className}`}
      {...rest}
    >
      {children}
    </th>
  );
};

export const Td = ({ children, className, ...rest }) => {
  return (
    <td
      className={`px-5 py-1.5 bg-transparent text-inherit text-xs  ${className}`}
      {...rest}
    >
      {children}
    </td>
  );
};

export const Options = ({ className, ...rest }) => {
  const [expand, setExpand] = useState(false);

  const onFunctions =
    Object.entries(rest)?.filter(([key]) => key?.startsWith('on')) || [];

  return (
    <td
      className={`-bottom-6 px-5 py-2 bg-transparent text-xs text-right ${className}`}
      tabIndex={1}
      {...Object.keys(rest)?.filter((key) => !key?.startsWith('on'))}
    >
      <section className="relative inline-block">
        <DotsVerticalIcon
          className="h-4 outline-none cursor-pointer"
          onClick={() => setExpand((prev) => !prev)}
          onBlur={() => {
            setTimeout(() => {
              setExpand(false);
            }, 500);
          }}
          tabIndex={1}
        />
        {expand && onFunctions?.length > 0 ? (
          <ul className="absolute top-0 shadow-xl right-[50%] text-left bg-white rounded  w-max">
            {onFunctions?.map(([name, func], index) => {
              let styles = '';
              if (index === 0) {
                styles = 'rounded-t';
              }
              if (index === onFunctions.length - 1) {
                styles = 'rounded-b';
              }
              return (
                <li
                  key={name}
                  className={`cursor-pointer w-full text-gray-600 text-xs leading-3 tracking-normal py-3 px-3 hover:bg-blue-light hover:text-blue-primary ${styles} px-3 font-normal`}
                  onClick={func}
                >
                  {unCamelCaseString(
                    name?.replace('on', '').replaceAll('-', ' ')
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
      </section>
    </td>
  );
};

const Table = ({ children, className, ...rest }) => {
  return (
    <table className={`w-full ${className}`} {...rest}>
      {children}
    </table>
  );
};

Table.Head = Head;
Table.Body = Body;
Table.Row = Row;
Table.Th = Th;
Table.Td = Td;
Table.Options = Options;

export default Table;
