import BlockContent from '@sanity/block-content-to-react';

const serializers = {
  types: {
    block: (props) => {
      const { style = 'normal' } = props.node;
      switch (style) {
        case 'h1':
          return <h1>{props.children}</h1>;
        case 'h2':
          return <h2>{props.children}</h2>;
        case 'blockquote':
          return <blockquote>{props.children}</blockquote>;
        default:
          return <p>{props.children}</p>;
      }
    },
  },
};
