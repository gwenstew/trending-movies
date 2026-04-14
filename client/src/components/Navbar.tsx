import {NavLink} from 'react-router-dom';

type NavItem = {
    label: string;
    href: string;
};

type NavProps = {
    title: string;
    links: NavItem[];
};



const Navbar: React.FC<NavProps> = ({links}) => {
    return (
        <nav className="mx:auto max-w-7x1 border-b-4 border-b-indigo-500">
            <div className='flex h-16 items-center'>
                <ul className='ml-10 flex items-baseline space-x-6'>
                    {links.map((link, index) => (
                        <li key={index}>
                            <NavLink to={link.href}>
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
