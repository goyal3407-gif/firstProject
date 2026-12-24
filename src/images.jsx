import {basePath} from './routes.js';
import React from 'react';
const photos={ceilings:{name:'hero',w:1672,h:1254,widths:[400,800,1200,1672]},gypsum:{name:'partition',w:867,h:1541,widths:[400,800,867]},painting:{name:'finish',w:1672,h:941,widths:[400,800,1200,1672]}};
export function ResponsivePhoto({category='ceilings',alt='',loading='lazy',sizes='(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 42vw',className='',priority=false}){
 const {name,w,h,widths}=photos[category]||photos.ceilings;
 const srcset=fmt=>widths.map(x=>basePath(`/assets/${name}-${x}.${fmt} ${x}w`)).join(', ');
 return <picture className={className}><source type="image/avif" srcSet={srcset('avif')} sizes={sizes}/><img src={basePath(`/assets/${name}-${widths[1]}.webp`)} srcSet={srcset('webp')} sizes={sizes} width={w} height={h} alt={alt} loading={loading} decoding="async" fetchPriority={priority?'high':undefined}/></picture>;
}
