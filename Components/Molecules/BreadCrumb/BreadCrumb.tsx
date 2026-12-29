import Link from "next/link";
import { IBreadcrumbProps } from "./BreadCrumb.Model";

const Breadcrumb: React.FC<IBreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="text-sm p-10">
      <ol className="flex flex-wrap items-center text-gray-600">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center">
              {!isLast && item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-gray-900 font-medium"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`${
                    isLast ? "text-gray-900 font-semibold" : "text-gray-600"
                  }`}
                >
                  {item.label}
                </span>
              )}

              {!isLast && <span className="mx-2 text-gray-400">{'>'}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
