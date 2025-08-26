import MailIcon from '@mui/icons-material/Mail';
export default function Header() {

    return (
        <header className="bg-slate-100 text-black p-4">
            <h1 className="text-4xl font-bold mb-4"> <MailIcon sx={{ fontSize: '34px', verticalAlign: 'middle', marginRight: '4px', color: 'darkBlue' }} /> Subject & Foam Line Tester</h1>
            <p className="text-md text-gray-700">Test your email subject lines for length, spam risk, and formatting</p>
        </header>
    );
}
