import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { FinesService } from './fines.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('fines')
export class FinesController {
constructor(private finesService: FinesService) {}

// Get all fines    (protected)
@UseGuards (JwtAuthGuard)
@Get()
async getAll() {
return this.finesService.getAll();
}

// Get single fine by id (protected)
@UseGuards (JwtAuthGuard)
@Get(':id')
async getOne(@Param('id') id: string) {
return this.finesService.findById(+id);
}

// Create fine (open - for demo)
@Post()
async create(@Body() body: { user_id: string; transaction_id: string, amount: string, status: string }) {
return this.finesService.createFine(body.user_id, body.transaction_id, body.amount, body.status);
}

// Update fine (protected)
@UseGuards (JwtAuthGuard)
@Put(':id')
async update(@Param('id') id: string, @Body() body: any) {
return this.finesService.updateFine(+id, body);
}
}