export interface User {
	id: string;
	userName: string; // API uses userName, but frontend might use username
	email: string;
	emailConfirmed?: boolean;
	phoneNumber?: string;
	phoneNumberConfirmed?: boolean;
	clientId: string;
	superUser?: boolean;
	userPermissions?: string[];
	
	// Frontend display properties
	firstName: string;
	middleName?: string;
	lastName: string;
	positionId: number;
	supervisorId?: number;
	gender?: string;
	image?: string;
	initials?: string;
	role?: string;
}
