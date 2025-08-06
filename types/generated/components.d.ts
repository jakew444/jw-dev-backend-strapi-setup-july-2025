import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksContactBlock extends Struct.ComponentSchema {
  collectionName: 'components_blocks_contact_blocks';
  info: {
    displayName: 'Contact Block';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface BlocksHeroBlock extends Struct.ComponentSchema {
  collectionName: 'components_blocks_hero_block_s';
  info: {
    displayName: 'Hero Block ';
  };
  attributes: {
    copy: Schema.Attribute.Blocks;
    cta: Schema.Attribute.Component<'elements.link', false>;
    emailAddress: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    mobileNumber: Schema.Attribute.String;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface BlocksPodsBlock extends Struct.ComponentSchema {
  collectionName: 'components_blocks_pods_blocks';
  info: {
    displayName: 'Pods Block';
  };
  attributes: {
    pod: Schema.Attribute.Component<'elements.pod', true>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksSliderBlock extends Struct.ComponentSchema {
  collectionName: 'components_blocks_slider_blocks';
  info: {
    displayName: 'Slider Block';
  };
  attributes: {
    cta: Schema.Attribute.Component<'elements.link', false>;
    slides: Schema.Attribute.Component<'elements.slides', true>;
    title: Schema.Attribute.String;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    buttonColour: Schema.Attribute.Enumeration<
      ['none', 'grey', 'black', 'white']
    >;
    Href: Schema.Attribute.String;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Text: Schema.Attribute.String;
  };
}

export interface ElementsLogo extends Struct.ComponentSchema {
  collectionName: 'components_elements_logos';
  info: {
    displayName: 'Logo';
  };
  attributes: {
    logoImage: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface ElementsNavItems extends Struct.ComponentSchema {
  collectionName: 'components_elements_nav_items';
  info: {
    displayName: 'Nav Items';
  };
  attributes: {
    isDropdown: Schema.Attribute.Boolean;
    item: Schema.Attribute.String;
    navLink: Schema.Attribute.Component<'elements.link', true>;
  };
}

export interface ElementsPod extends Struct.ComponentSchema {
  collectionName: 'components_elements_pods';
  info: {
    displayName: 'Pod';
  };
  attributes: {
    copy: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ElementsSlides extends Struct.ComponentSchema {
  collectionName: 'components_elements_slides';
  info: {
    displayName: 'Slides';
  };
  attributes: {
    slideCopy: Schema.Attribute.Blocks;
    slideCTA: Schema.Attribute.Component<'elements.link', false>;
    slideImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    footerMenu: Schema.Attribute.Component<'elements.nav-items', true>;
    logo: Schema.Attribute.Component<'elements.logo', false>;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    cta: Schema.Attribute.Component<'elements.link', false>;
    logo: Schema.Attribute.Component<'elements.logo', false>;
    navItems: Schema.Attribute.Component<'elements.nav-items', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.contact-block': BlocksContactBlock;
      'blocks.hero-block': BlocksHeroBlock;
      'blocks.pods-block': BlocksPodsBlock;
      'blocks.slider-block': BlocksSliderBlock;
      'elements.link': ElementsLink;
      'elements.logo': ElementsLogo;
      'elements.nav-items': ElementsNavItems;
      'elements.pod': ElementsPod;
      'elements.slides': ElementsSlides;
      'layout.footer': LayoutFooter;
      'layout.header': LayoutHeader;
    }
  }
}
