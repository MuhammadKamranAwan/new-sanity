import { type SchemaTypeDefinition } from 'sanity'
import { headerBanner } from './header-banner';
import { celebrationchance } from './celebrationchance';
import { unparalleled } from './unparallel';
import { Footer } from './footer';
import { supportus } from './yousupport';
import { ways } from './ways';
import { impact } from './impact';
import { wheretogoes } from './wheretogoes';
import { ourmission } from './ourmission'
import { blockContentType } from './blockContentType';
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType,headerBanner,ourmission,celebrationchance,unparalleled,impact,ways,wheretogoes,Footer,supportus],
}
