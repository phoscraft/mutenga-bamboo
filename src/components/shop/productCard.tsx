import { Product } from 'src/types/general';
import { buttonClass } from '../ui';

export function ProductCard(props: Product) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-900/5">
      <div className="aspect-[4/3] overflow-hidden bg-gray-50">
        {props.image ? (
          <img
            src={props.image}
            alt={props.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <iframe
            className="h-full w-full"
            src={props.iframe}
            title={props.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-gray-900">{props.name}</h3>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xl font-bold tracking-tight text-gray-900">{props.price}</p>
          <a href={props.link} className={buttonClass('primary', 'px-5 py-2.5')}>
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}
