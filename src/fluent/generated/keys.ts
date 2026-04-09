import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    accessory_1: {
                        table: 'x_epams_accessorie_accessory'
                        id: 'a4c4549a47c149568f5ff5caf9101ae0'
                    }
                    accessory_2: {
                        table: 'x_epams_accessorie_accessory'
                        id: 'ae7618a3531c4b1e857d74ae5a8c3845'
                    }
                    accessory_3: {
                        table: 'x_epams_accessorie_accessory'
                        id: '3d69863c50c04ba0b66df0e94778250c'
                    }
                    accessory_4: {
                        table: 'x_epams_accessorie_accessory'
                        id: '6ba4ccbfd35d490e9fc2353ee8c4a5c2'
                    }
                    accessory_5: {
                        table: 'x_epams_accessorie_accessory'
                        id: 'ea30cb24be444ab8aaf6ad546c201bcf'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'd22af073f5e74e34b03c2e7a1f3eace7'
                    }
                    br_set_timestamps: {
                        table: 'sys_script'
                        id: 'a49ad913839e4aae87d8db8b8ac67d6b'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '6412648931ca473ebb459896e0fe1862'
                    }
                    'src_server_request-utils_js': {
                        table: 'sys_module'
                        id: 'f24bee7cb26f4109b704ab3e374fbd94'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '03d8e2519dde47238829fddf1817f07a'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'fulfilled'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0677aa555a3f4a68a5fb7e51136fdad1'
                        key: {
                            name: 'x_epams_accessorie_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '07052749eb6a4c4abbde17eef559caf3'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '07945ed0dc7840dc97e5be65e1a33c7d'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'draft'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0acd621857034b22bc6aee9f91ca1580'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'pending_approval'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0e713d8a9fb8453184fff72df4a2fdba'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '10c870a7de354b5ebddedcccb2d60fd0'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'office_supplies'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11ed2e2f6b104d99805bf4ae22eac2c6'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'comments'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1280f0ac0c2f40728157fd5b9b5586ce'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '1a5dee5f0d9b4ffda23145987688f753'
                        key: {
                            role: {
                                id: '57e020d7c60c4d11a230889acdfe711b'
                                key: {
                                    name: 'x_epams_accessorie.approver'
                                }
                            }
                            contains: {
                                id: '3f2bc03e6bbf436e8b6d2ef7dee31d45'
                                key: {
                                    name: 'x_epams_accessorie.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1a67f3d9e9b945fcb890276fc02a82a7'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '1b9343c47f024858bb228b7c5fe9e758'
                        key: {
                            application_file: '5bf14b8428664817a74869c657afc605'
                            source_artifact: '97ac7d2ddcf74a8988fdeddda0b96490'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '1f3773fd81a14c019556812c76f265f0'
                        key: {
                            endpoint: 'x_epams_accessorie_dashboard.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ab1499534b04f91a2b4c07a937b1c17'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'model_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dccfd809ece435c9b5f6c9a7daf5924'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3091be857a7f4f2dbeece4d35cc61ccd'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'tools'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30c1199369ad40df8b6802702cfcec24'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'hardware'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '313e8f8c201b4841893d9c71f473471b'
                        key: {
                            name: 'x_epams_accessorie_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '316a9185e66f43bdae7b2fd7a5723bfe'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'total_quantity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '353f1b835a554ab584a6e006b65c5a98'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '359364648d114a07bf886289602037ab'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3608ceec22684e8c8d1e3c02d1d9feac'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3708a4db280841dd9b4cc444a7b525d0'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'price'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3928ec119b0b433f95aed72dcb9cc7bc'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a904bcac9ef4754a2a3b5599e91a069'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'approved_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e9c584c2136427ab97959ea18f384b7'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'price'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '3f2bc03e6bbf436e8b6d2ef7dee31d45'
                        key: {
                            name: 'x_epams_accessorie.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42209529f4304fdc8dbf4f2c0325a808'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'requires_approval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '454893c786f549ddac61b3db91b06655'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '455b01ec4ae743cca05663f784f86515'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'rejected_reason'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '463c6146ef9745e5ad7eac0dce324515'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                            value: 'critical'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b899ca14ece44258d682facd3300e34'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4bafaa06b4cb4f819bf375aa7b7132fb'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ef01620e9624283808cde33744e4e9e'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                            value: 'discontinued'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ffd0f81e7594361bdee179170d80c80'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '550cd3b23473411f828c9e77878980bb'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'software'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '55903c41ffea4c7cb8c7e65327371b3a'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'approved_on'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5598486a0b2449278d811759e4f0475f'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '577557a66585462b8540b3a5cf07b1fb'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'requested_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '57af576c695b4b6689c88a8c8facb906'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '57e020d7c60c4d11a230889acdfe711b'
                        key: {
                            name: 'x_epams_accessorie.approver'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59831f4067874ce885a1328e78db7bc5'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '5bf14b8428664817a74869c657afc605'
                        key: {
                            name: 'x_epams_accessorie/main.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64ef6be2159f4b0689d140cce1eb4c89'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'accessory'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6538a050d6b14ae391c129baa63fbf67'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69a1ead848e547e1a5451326ba9ff488'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6bbf9d1abafe4791b675a765df093d43'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '6cfb3a94f369404dbc70ef8a04900624'
                        key: {
                            role: {
                                id: 'aeada973738b462eb4667c573b64dea5'
                                key: {
                                    name: 'x_epams_accessorie.admin'
                                }
                            }
                            contains: {
                                id: '57e020d7c60c4d11a230889acdfe711b'
                                key: {
                                    name: 'x_epams_accessorie.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '756df579d562423c9e429e0a778c83ce'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'quantity_requested'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7bc3e2ee34b94250823f91422b52fa17'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'model_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f60d688e8ee41b09678c74261c92ac6'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '801fcf056bfb4e298cc319ac48fb1c04'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80981a2968f04e928fa1c6774ff4b378'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'accessory'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84c3e201c88844d091b90520e81b1419'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84f75274e3d84dd7b3556cc0e2110bc8'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'requested_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '85f1602b736843e2b82e0597ac532cb7'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            value: 'electronics'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '883e05191ca345c48c9808a7cbd7254b'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89b83821d9154d9d8fc857423c508a61'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8ac854b704894f229e4cda7ddfcd66fc'
                        key: {
                            application_file: '1f3773fd81a14c019556812c76f265f0'
                            source_artifact: '97ac7d2ddcf74a8988fdeddda0b96490'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c651359218749ad93e6afb5b82ef46d'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'business_justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8cb85a7404c64a4f85cb96da2cd75fd7'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91a61af6ca6d484691f60b3123636306'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'available_quantity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9482c08d7dbc4cb5bb24af43d17ac98e'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'available_quantity'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '95ec180e08da420a87d61dae518a35f8'
                        key: {
                            name: 'x_epams_accessorie/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96aa8515f1134c48954667744b6dccff'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96cafc9405d34b819500be299291c3d4'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                            value: 'active'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '97ac7d2ddcf74a8988fdeddda0b96490'
                        key: {
                            name: 'x_epams_accessorie_dashboard.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9ef9d75f5ad94621bf9b22f84d5ed25b'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2ac15ee58ce416e8da8e5c156a43cb4'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'quantity_requested'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a314f4c29ee346ee9ef12915545fd145'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a3f5c9c08be24142923b6ee4f6e54d51'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'submitted'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a98d2721b3014642b58169f3d2bef48b'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9c3786673754becb4a45bcb7e79bcb7'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'fulfilled_on'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'aeada973738b462eb4667c573b64dea5'
                        key: {
                            name: 'x_epams_accessorie.admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b009629c362642c69ed53dfafd3967e6'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b352f213f42e4bd8924e841a83e51e89'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3977dcd83a74bd99e6f7a36fb7374ed'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'business_justification'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5503d557287451d978b46ce92df87b7'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8c466baf96c4f1cbe4903e935269666'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c003e5d9daa44f5d935ac8451fb19933'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0e411d212fc4ae986621a2282346043'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'manufacturer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c44be7997dd44f08b3c8f50aba75fb23'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'how_it_works'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'c4edf9bce01b4d449289ca961c6aa6da'
                        key: {
                            category: 'x_epams_accessorie_request'
                            prefix: 'REQ'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca756fa887f14899810010cc9d2eb64a'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'how_it_works'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cc87a2ad63fa4c979a602d4061bda260'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'urgency'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccfac523bb4c48f9a8ce85e0833dc1f5'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd3d78544e5df4cf8918dc2df8b8df486'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4802b80c51c4dffba50dc318b65146d'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'total_quantity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd92bb05f4550445e91aad13dedad6f33'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'requires_approval'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de404e1f473f49d1a471f6fa08212e94'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'manufacturer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e151d88aa40e4979b1d19c2efbf11c51'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'fulfilled_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec14d6236dfa46d296424e3466cd5586'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f34638ded82f49389477126efd6ebb04'
                        key: {
                            name: 'x_epams_accessorie_accessory'
                            element: 'status'
                            value: 'inactive'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f5d8a4ded68a4fa4920aadc7bd938b29'
                        key: {
                            application_file: '95ec180e08da420a87d61dae518a35f8'
                            source_artifact: '97ac7d2ddcf74a8988fdeddda0b96490'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f82082ac3bd84c9398f0065c6d7472c4'
                        key: {
                            name: 'x_epams_accessorie_request'
                            element: 'rejected_reason'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
