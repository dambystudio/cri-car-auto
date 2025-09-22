import type { Schema, Struct } from '@strapi/strapi';

export interface AutoSpecifications extends Struct.ComponentSchema {
  collectionName: 'components_auto_specifications';
  info: {
    description: "Specifiche tecniche dell'auto";
    displayName: 'Specifications';
  };
  attributes: {
    accelerazione: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    bagagliaio: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    cilindrata: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    consumi: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    emissioni: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    porte: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 10;
      }>;
    posti: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 10;
      }>;
    potenza: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
    trazione: Schema.Attribute.Enumeration<
      ['Anteriore', 'Posteriore', 'Integrale']
    >;
    velocitaMax: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'auto.specifications': AutoSpecifications;
    }
  }
}
