import {basePath} from './routes.js';
import React from 'react';
const photos={hero:{name:'hero',w:1672,h:940,widths:[400,800,1200,1672]},ceilings:{name:'ceilings',w:1672,h:940,widths:[400,800,1200,1672]},gypsum:{name:'gypsum',w:867,h:1541,widths:[400,800,867]},painting:{name:'painting',w:1672,h:940,widths:[400,800,1200,1672]},team:{name:'team',w:867,h:1541,widths:[400,800,867]}};
export function ResponsivePhoto({category='ceilings',alt='',loading='lazy',sizes='(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 42vw',className='',priority=false}){
 const {name,w,h,widths}=photos[category]||photos.ceilings;
 const srcset=fmt=>widths.map(x=>basePath(`/assets/${name}-${x}.${fmt} ${x}w`)).join(', ');
 return <picture className={className}><img src={basePath(`/assets/${name}-${widths[1]}.webp`)} srcSet={srcset('webp')} sizes={sizes} width={w} height={h} alt={alt} loading={loading} decoding="async" fetchPriority={priority?'high':undefined}/></picture>;
}
