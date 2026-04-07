import Image from 'next/image';
import Link from 'next/link';
import {
	AiOutlineTwitter,
	AiOutlineGithub,
	AiOutlineMail,
} from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import me from '../../public/assets/me.jpg'

const Footer = () => {

  const socials = [
    { logo: <AiOutlineGithub/>, link: 'https://github.com/noelregis718' },
    { logo: <AiOutlineMail/>, link: 'mailto:noelregis718@gmail.com' },
];

	return (
		<footer className='text-white mt-16 animate-fadeUp'>
			<div className='flex flex-col min-[430px]:flex-row justify-between py-10 px-2'>
				<div>
					<div className='mb-3 flex items-center'>
            <Image className="w-10 h-10 rounded-full mr-2" src={me} alt="Noel Regis"/>
						<Link className='text-xl font-semibold' href='/'>
							Noel Regis
						</Link>
					</div>
					<div className='text-sm'>
						<p>Copyright &copy; 2026 Noel Regis</p>
						<p>All rights reserved.</p>
					</div>
				</div>
				<div>
					<h4 className='min-[1400px]:mb-3 flex font-semibold items-center text-lg h-10'>Socials</h4>
					<nav className='flex flex-wrap'>
            {socials.map((social, index) => (
                    <Link key={index} href={social.link} className='bg-white text-black text-lg rounded-full p-1.5 mr-2'>
                        {social.logo}
                    </Link>
            ))}
					</nav>
				</div>
			</div>
		</footer>
	);
};

export default Footer;