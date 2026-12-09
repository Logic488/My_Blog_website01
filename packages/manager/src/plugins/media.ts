/** Media plugin — manager editor field registration. */
import TagsField from '../components/schema/fields/TagsField.vue'
import { registerSchemaField } from '../data/schemaFields'

registerSchemaField('tags', TagsField)