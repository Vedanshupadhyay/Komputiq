/**
 * SpecsTable — displays product specifications in a styled two-column table.
 */
const SpecsTable = ({ specs = [] }) => {
  if (!specs.length) return null;

  return (
    <div className="overflow-hidden border border-brand-border rounded-sm">
      <table className="w-full text-sm" aria-label="Product specifications">
        <tbody>
          {specs.map((spec, i) => (
            <tr
              key={i}
              className={`border-b border-brand-border last:border-0 ${
                i % 2 === 0 ? 'bg-brand-black/40' : 'bg-brand-surface/40'
              }`}
            >
              <td className="px-4 py-3 font-heading text-xs font-semibold text-brand-cyan uppercase tracking-wider w-1/3">
                {spec.label}
              </td>
              <td className="px-4 py-3 text-brand-white font-mono text-xs">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SpecsTable;
