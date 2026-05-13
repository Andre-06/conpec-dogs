import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faPaw } from '@fortawesome/free-solid-svg-icons';

export default function Header () {
    return (
        <div className="border-b border-gray-200">
            <nav className=" h-15  px-2 flex items-center justify-between mx-auto w-full max-w-4xl ">
                <a className=" cursor-pointer">
                    <FontAwesomeIcon icon={faPaw}
                                     className="h-5 w-5" />
                </a>
                <a className="flex gap-3 cursor-pointer">
                    Login / Cadastrar
                    <FontAwesomeIcon icon={faUser}
                                     className="h-5 w-5" />
                </a>
            </nav>
        </div>
    )
}