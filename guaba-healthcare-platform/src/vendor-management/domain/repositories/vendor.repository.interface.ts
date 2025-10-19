import { Vendor } from '../entities/vendor.entity';
import { VendorId } from '../value-objects/vendor-id.vo';
import { Email } from '@shared/domain/value-objects/email.vo';
import { VendorType } from '../enums/vendor-type.enum';
import { VendorStatus } from '../enums/vendor-status.enum';
import { Region } from '@shared/domain/enums/region.enum';

export const VENDOR_REPOSITORY = Symbol('VendorRepository');

export interface VendorRepository {
  save(vendor: Vendor): Promise<void>;
  findById(id: VendorId): Promise<Vendor | null>;
  findByEmail(email: Email): Promise<Vendor | null>;
  findByType(type: VendorType): Promise<Vendor[]>;
  findByStatus(status: VendorStatus): Promise<Vendor[]>;
  findByRegion(region: Region): Promise<Vendor[]>;
  findByTypeAndRegion(type: VendorType, region: Region): Promise<Vendor[]>;
  findVerifiedVendors(): Promise<Vendor[]>;
  findVendorsBySpecialty(specialty: string): Promise<Vendor[]>;
  findVendorsByLocation(latitude: number, longitude: number, radius: number): Promise<Vendor[]>;
  exists(id: VendorId): Promise<boolean>;
  existsByEmail(email: Email): Promise<boolean>;
  delete(id: VendorId): Promise<void>;
  count(): Promise<number>;
  countByType(type: VendorType): Promise<number>;
  countByStatus(status: VendorStatus): Promise<number>;
  countByRegion(region: Region): Promise<number>;
}
