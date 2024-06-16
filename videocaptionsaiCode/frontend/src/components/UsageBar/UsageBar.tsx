import { Grid, Progress, Text } from '@nextui-org/react';
import { useRouter } from 'next/navigation';
import Routes from '../../../routes';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { getUsage } from '@/apis/paymentsApis';


const SpecialText = styled.p`
    
`



const UsageBar = ({ }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [current, setCurrent] = useState(0);
    const [total, setTotal] = useState(4);
    const [value, setValue] = useState((current / total) * 100);

    const getUsageData = async () => {
        let res = await getUsage();
        setTotal(res.data.plan)
        setCurrent(res.data.consumed)
        let progress = (res.data.consumed / res.data.plan) * 100
        setValue(progress)
        return res.data
    }

    useEffect(() => {
        getUsageData();
    }, [])

    return (
        <Grid.Container
            gap={0}
            className='gtag_usage_progressbar'
            justify="center"
            css={{ cursor: 'pointer' }}
            onClick={() => router.push(Routes.billings.path)}
        >
            {!loading && (
                <Grid xs={12} css={{ mb: '$0' }}>
                    <Text
                        size="$xs"
                        weight="semibold"
                        css={{ width: '100%', '@xsMax': { ta: 'center' } }}
                    >
                        {total - current}&nbsp;
                        videos remaining
                    </Text>
                </Grid>
            )}
            <Grid xs={12} md={12}>
                <Progress
                    size="sm"
                    shadow
                    className={`gtag_usage_progress_bar_${value}`}
                    squared={false}
                    indeterminated={loading}
                    value={value}
                    color={value < 80 ? "success" : value > 95 ? "error" : "warning"}
                    status={value < 80 ? "success" : value > 95 ? "error" : "warning"}
                />
            </Grid>
        </Grid.Container>
    );
};

export default UsageBar;
