import DoDont from '../../docs/DoDont'
import Avatar from '../Avatar/Avatar'
import Button from '../Button/Button'
import DescriptionList from '../DescriptionList/DescriptionList'
import LoadingState from '../LoadingState/LoadingState'
import TextLink from '../TextLink/TextLink'
import PageHeader from './PageHeader'

export default {
  title: 'Components/Basics',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Small building blocks: **PageHeader** (the one h1 on every screen), **Avatar** (initials, decorative), **TextLink** (an underlined link), **DescriptionList** (labels with values) and **LoadingState** (a spinner with text).',
      },
    },
  },
}

export const PageHeaders = {
  render: () => (
    <PageHeader
      title="Users"
      description="Everyone who has access to this console."
      actions={<Button icon="user-plus">Add user</Button>}
    />
  ),
}

export const Avatars = {
  render: () => (
    <div className="ds-docs-row">
      <Avatar name="Amelia Brooks" />
      <Avatar name="Rafael Costa" />
      <Avatar name="Hana" />
    </div>
  ),
}

export const Links = {
  render: () => (
    <DoDont
      doText="Use link text that says where the link goes."
      doExample={<TextLink href="#users">View all users</TextLink>}
      dontText="Do not use “click here” or “read more”."
      dontExample={<TextLink href="#users">Click here</TextLink>}
    />
  ),
}

export const DescriptionLists = {
  render: () => (
    <DescriptionList
      items={[
        { label: 'Version', value: '1.0.0' },
        { label: 'Users loaded', value: '12' },
        { label: 'Browser connection', value: 'Online' },
      ]}
    />
  ),
}

export const Loading = { render: () => <LoadingState label="Loading users" /> }
