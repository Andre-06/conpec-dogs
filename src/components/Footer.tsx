import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faPaw } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
    return (
        <footer className="bg-[#fb1] h-40 flex flex-col items-center justify-center gap-4 text-[#333]">
            <div className="flex items-center justify-center">
                <FontAwesomeIcon icon={faPaw}
                                 className="h-5 w-5" />
            </div>

            <p className="text-lg font-medium">
                Dogs. Alguns direitos reservados.
            </p>
        </footer>
    );
}