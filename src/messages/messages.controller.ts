import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-messages.dto';
import { MessagesService } from './message.services';

@Controller('/messages')
export class MessagesController {
    constructor(public messagesService: MessagesService) {
    }

    @Get()
    listMessages() {
        return this.messagesService.findAll();
    }

    @Post()
    createMessage(@Body() body: CreateMessageDto) {
        return this.messagesService.create(body.content);
    }

    @Get('/:id')
    async getMessageById(@Param('id') id: string) {

        const message = await this.messagesService.findOne(id);

        if (!message) {
            return new NotFoundException(`Message not found`);
        }

        return message;
    }
}
