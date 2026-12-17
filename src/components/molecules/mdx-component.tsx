import * as runtime from 'react/jsx-runtime';
import { EnterAnimation } from '../atoms/enter-animation';

// Velite compiles the MDX files of this repo to a function body at build time.
const getMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

export const MDXComponent = ({ code }: { code: string }) => {
  const Component = getMDXComponent(code);

  return (
    <EnterAnimation>
      <article className="p-2.5 [&_pre]:overflow-x-auto">
        <Component />
      </article>
    </EnterAnimation>
  );
};
