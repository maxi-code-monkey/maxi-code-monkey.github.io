// PROTOTYPE: three variants of QuoteList, switch with ?variant=A|B|C (or ←/→). Delete after picking.
import React from 'react';

import Carousel from './Carousel';
import StackedList from './prototype/StackedList';
import AvatarTabs from './prototype/AvatarTabs';
import PrototypeSwitcher, { useVariant } from './prototype/PrototypeSwitcher';
import { QuoteListProps } from './types';

const VARIANTS = [
  { key: 'A', name: 'Carousel (current)' },
  { key: 'B', name: 'Stacked list' },
  { key: 'C', name: 'Avatar tabs + pull-quote' },
];

const QuoteList = (props: QuoteListProps) => {
  const [variant, setVariant] = useVariant(VARIANTS.map((v) => v.key));
  return (
    <>
      {variant === 'A' && <Carousel {...props} />}
      {variant === 'B' && <StackedList {...props} />}
      {variant === 'C' && <AvatarTabs {...props} />}
      <PrototypeSwitcher variants={VARIANTS} current={variant} onChange={setVariant} />
    </>
  );
};

export default QuoteList;
