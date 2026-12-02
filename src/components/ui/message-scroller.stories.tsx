import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FileTextIcon } from 'lucide-react';

import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from './attachment';
import { Bubble, BubbleContent } from './bubble';
import { DirectionProvider } from './direction';
import { Marker, MarkerContent } from './marker';
import { Message, MessageContent, MessageHeader } from './message';
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from './message-scroller';

const messages = [
  { id: 'review-request', align: 'start', author: 'Reviewer', text: 'Please check the updated layout on your phone.' },
  { id: 'review-reply', align: 'end', author: 'Developer', text: 'The menu and form fit on a narrow screen.' },
  { id: 'review-notes', align: 'start', author: 'Reviewer', text: 'Here are the notes from the tablet review.' },
] as const;

const meta = { title: 'UI/MessageScroller', component: MessageScroller } satisfies Meta<typeof MessageScroller>;

export default meta;
type Story = StoryObj<typeof meta>;

function ConversationPreview({ direction }: { direction: 'ltr' | 'rtl' }) {
  return (
    <DirectionProvider dir={direction}>
      <div dir={direction} className='h-72 w-lg max-w-full rounded-xl border'>
        <MessageScrollerProvider defaultScrollPosition='start'>
          <MessageScroller>
            <MessageScrollerViewport aria-label='Conversation history' className='p-panel'>
              <MessageScrollerContent>
                <Marker variant='separator'>
                  <MarkerContent>Today</MarkerContent>
                </Marker>
                {messages.map(({ id, align, author, text }) => (
                  <MessageScrollerItem key={id} messageId={id}>
                    <Message align={align}>
                      <MessageContent>
                        <MessageHeader>{author}</MessageHeader>
                        <Bubble variant={align === 'start' ? 'muted' : 'default'}>
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                        {id === 'review-notes' ? (
                          <Attachment>
                            <AttachmentMedia>
                              <FileTextIcon aria-hidden='true' />
                            </AttachmentMedia>
                            <AttachmentContent>
                              <AttachmentTitle>Tablet review.pdf</AttachmentTitle>
                              <AttachmentDescription>84 KB</AttachmentDescription>
                            </AttachmentContent>
                          </Attachment>
                        ) : null}
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
    </DirectionProvider>
  );
}

export const Conversation: Story = { render: () => <ConversationPreview direction='ltr' /> };
export const RightToLeft: Story = { render: () => <ConversationPreview direction='rtl' /> };
