import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { NewUserData } from '../../models/user.model';
import { ApiService } from '../../services/api/api-service';
import { AuthService } from '../../services/auth/auth-service';
import { RegisterPage } from './register';

describe('RegisterPage', () => {
    let component: RegisterPage;
    let fixture: ComponentFixture<RegisterPage>;
    let api: { register: ReturnType<typeof vi.fn> };
    let auth: { loadCurrentUser: ReturnType<typeof vi.fn> };
    let router: Router;

    beforeEach(async () => {
        api = { register: vi.fn().mockReturnValue(of({ token: 'test-token' })) };
        auth = {
            loadCurrentUser: vi.fn().mockReturnValue(of({ id: 1, name: 'Diner', email: 'diner@example.com' })),
        };
        await TestBed.configureTestingModule({
            imports: [RegisterPage],
            providers: [
                { provide: ApiService, useValue: api },
                { provide: AuthService, useValue: auth },
                provideRouter([]),
            ],
        }).compileComponents();

        router = TestBed.inject(Router);
        vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
        fixture = TestBed.createComponent(RegisterPage);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('renders every registration field other than the generated id', () => {
        for (const field of ['name', 'email', 'password', 'phone', 'address', 'city', 'postalCode']) {
            expect(fixture.nativeElement.querySelector(`[name="${field}"]`)).toBeTruthy();
        }
        expect(fixture.nativeElement.querySelector('[name="id"]')).toBeNull();
        expect(fixture.nativeElement.querySelectorAll('input.is-invalid')).toHaveLength(0);
        expect(fixture.nativeElement.querySelectorAll('small.text-danger')).toHaveLength(0);
    });

    it('does not submit when any required field is empty after trimming', () => {
        component.submit();
        fixture.detectChanges();

        expect(api.register).not.toHaveBeenCalled();
        const invalidControls = fixture.nativeElement.querySelectorAll('input.is-invalid');
        const messages = fixture.nativeElement.querySelectorAll('small.text-danger');
        expect(invalidControls).toHaveLength(7);
        expect(messages).toHaveLength(7);
        for (const control of Array.from(invalidControls) as HTMLInputElement[]) {
            expect(control.getAttribute('aria-invalid')).toBe('true');
            expect(control.title).toMatch(/required/i);
        }
        expect(fixture.nativeElement.querySelector('#name-error').textContent).toContain('required');
        expect(fixture.nativeElement.querySelector('#postalCode-error').textContent).toContain('required');
    });

    it('shows a field error as soon as that field is touched', () => {
        const name = fixture.nativeElement.querySelector('#name') as HTMLInputElement;
        name.dispatchEvent(new Event('blur'));
        fixture.detectChanges();

        expect(name.classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#name-error').textContent).toContain('required');
        expect(fixture.nativeElement.querySelector('#email.is-invalid')).toBeNull();
        expect(fixture.nativeElement.querySelectorAll('small.text-danger')).toHaveLength(1);
    });

    it('rejects whitespace-only values and invalid email formats', () => {
        component.userModel = {
            name: 'Diner',
            email: 'not-an-email',
            password: 'validPass1!',
            phone: '555-0123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };
        component.submit();
        fixture.detectChanges();

        expect(api.register).not.toHaveBeenCalled();
        expect(fixture.nativeElement.querySelector('#email').classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#email-error').textContent).toContain('valid email');
        expect(fixture.nativeElement.querySelector('#email').title).toContain('valid email');

        const email = fixture.nativeElement.querySelector('#email') as HTMLInputElement;
        const phone = fixture.nativeElement.querySelector('#phone') as HTMLInputElement;
        email.value = ' diner@example.com ';
        email.dispatchEvent(new Event('input'));
        phone.value = '   ';
        phone.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        expect(email.classList).not.toContain('is-invalid');
        expect(phone.classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#phone-error').textContent).toContain('required');
    });

    it('reports each unmet password requirement and rejects the submission', () => {
        component.userModel = {
            name: 'Diner',
            email: 'diner@example.com',
            password: 'abc',
            phone: '5555550123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };

        component.submit();
        fixture.detectChanges();

        expect(api.register).not.toHaveBeenCalled();
        expect(fixture.nativeElement.querySelector('#password').classList).toContain('is-invalid');
        expect(fixture.nativeElement.querySelector('#password-error').textContent).toContain('at least 8 characters');
        expect(fixture.nativeElement.querySelector('#password-error').textContent).toContain('digit');
        expect(fixture.nativeElement.querySelector('#password-error').textContent).toContain('symbol');
        expect(fixture.nativeElement.querySelector('#password').title).toContain('symbol');
    });

    it('does not treat whitespace as a password symbol', () => {
        component.userModel = {
            name: 'Diner',
            email: 'diner@example.com',
            password: 'abc123  ',
            phone: '555-0123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };

        component.submit();
        fixture.detectChanges();

        expect(api.register).not.toHaveBeenCalled();
        expect(fixture.nativeElement.querySelector('#password-error').textContent).toContain('symbol');
    });

    it('requires exactly 10 phone-number digits and renders the format error', () => {
        const validUser: NewUserData = {
            name: 'Diner',
            email: 'diner@example.com',
            password: 'secret123!',
            phone: '5555550123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };

        for (const phone of ['555555123', '55555501234', '555-555-0123']) {
            component.userModel = { ...validUser, phone };
            component.submit();
            fixture.detectChanges();

            expect(api.register).not.toHaveBeenCalled();
            expect(fixture.nativeElement.querySelector('#phone').classList).toContain('is-invalid');
            expect(fixture.nativeElement.querySelector('#phone-error').textContent).toContain('exactly 10 digits');
            expect(fixture.nativeElement.querySelector('#phone').title).toContain('exactly 10 digits');
        }
    });

    it('submits the complete NewUserData payload', () => {
        const newUser: NewUserData = {
            name: 'Diner',
            email: 'diner@example.com',
            password: 'secret123!',
            phone: '5555550123',
            address: '4 Food Street',
            city: 'Austin',
            postalCode: '78701',
        };
        component.userModel = newUser;

        component.submit();

        expect(api.register).toHaveBeenCalledWith(newUser);
        expect(auth.loadCurrentUser).toHaveBeenCalled();
        expect(router.navigateByUrl).toHaveBeenCalledWith('/');
    });
});
