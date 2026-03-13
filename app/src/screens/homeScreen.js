import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { productAPI } from '../services/api';

const initialForm = {
    name: '',
    price: '',
    imageUrl: '',
    description: '',
};

export default function HomeScreen() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
    };

    const fetchProducts = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await productAPI.getAll();
            setProducts(Array.isArray(data) ? data : []);
        } catch (e) {
            setError(e?.response?.data?.error ?? e?.message ?? 'Kunne ikke hente produkter');
        } finally {
            setLoading(false);
        }
    };

    const buildPayload = () => {
        const name = form.name.trim();
        const imageUrl = form.imageUrl.trim();
        const description = form.description.trim();
        const price = Number(form.price);

        if (!name || !imageUrl || !description) {
            setError('Udfyld navn, pris, billede-url og beskrivelse');
            return null;
        }

        if (Number.isNaN(price) || price < 0) {
            setError('Pris skal være et tal større end eller lig med 0');
            return null;
        }

        return {
            name,
            price,
            imageUrl,
            description,
        };
    };

    const handleSubmit = async () => {
        const payload = buildPayload();
        if (!payload) return;

        setError('');
        setLoading(true);
        try {
            if (editingId == null) {
                await productAPI.create(payload);
            } else {
                await productAPI.update(editingId, payload);
            }

            resetForm();

            const data = await productAPI.getAll();
            setProducts(Array.isArray(data) ? data : []);
        } catch (e) {
            setError(e?.response?.data?.error ?? e?.message ?? 'Kunne ikke gemme produkt');
        } finally {
            setLoading(false);
        }
    };

    const startEdit = (product) => {
        setEditingId(product.id);
        setForm({
            name: product.name ?? '',
            price: String(product.price ?? ''),
            imageUrl: product.imageUrl ?? '',
            description: product.description ?? '',
        });
    };

    const performDelete = async (product) => {
        setError('');
        setLoading(true);
        try {
            await productAPI.delete(product.id);
            setProducts((prev) => prev.filter((x) => x.id !== product.id));
            if (editingId === product.id) resetForm();
        } catch (e) {
            setError(e?.response?.status === 404 ? 'Produkt findes ikke' : e?.message ?? 'Kunne ikke slette produkt');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (product) => {
        if (Platform.OS === 'web' && typeof window !== 'undefined') {
            if (window.confirm(`Vil du slette ${product.name}?`)) {
                performDelete(product);
            }
            return;
        }

        Alert.alert(
            'Slet produkt',
            `Vil du slette ${product.name}?`,
            [
                { text: 'Nej', style: 'cancel' },
                { text: 'Ja', style: 'destructive', onPress: () => performDelete(product) },
            ]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Produkter</Text>
            <Text style={styles.subtitle}>Hent, tilføj, rediger og slet produkter</Text>

            <View style={styles.form}>
                <TextInput
                    style={[styles.input, styles.inputSpacing]}
                    placeholder="Navn"
                    placeholderTextColor="#888"
                    value={form.name}
                    onChangeText={(value) => setForm((prev) => ({ ...prev, name: value }))}
                    editable={!loading}
                />
                <TextInput
                    style={[styles.input, styles.inputSpacing]}
                    placeholder="Pris"
                    placeholderTextColor="#888"
                    value={form.price}
                    onChangeText={(value) => setForm((prev) => ({ ...prev, price: value }))}
                    keyboardType="decimal-pad"
                    editable={!loading}
                />
                <TextInput
                    style={[styles.input, styles.inputSpacing]}
                    placeholder="Billede URL"
                    placeholderTextColor="#888"
                    value={form.imageUrl}
                    onChangeText={(value) => setForm((prev) => ({ ...prev, imageUrl: value }))}
                    autoCapitalize="none"
                    editable={!loading}
                />
                <TextInput
                    style={[styles.input, styles.inputSpacing, styles.textArea]}
                    placeholder="Beskrivelse"
                    placeholderTextColor="#888"
                    value={form.description}
                    onChangeText={(value) => setForm((prev) => ({ ...prev, description: value }))}
                    multiline
                    editable={!loading}
                />

                <TouchableOpacity style={styles.addBtn} onPress={handleSubmit} disabled={loading}>
                    <Text style={styles.buttonText}>{editingId == null ? 'Tilføj produkt' : 'Gem ændringer'}</Text>
                </TouchableOpacity>

                {editingId != null ? (
                    <TouchableOpacity style={styles.cancelBtn} onPress={resetForm} disabled={loading}>
                        <Text style={styles.buttonText}>Annuller redigering</Text>
                    </TouchableOpacity>
                ) : null}
            </View>

            <TouchableOpacity style={styles.button} onPress={fetchProducts} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Opdater produktliste</Text>}
            </TouchableOpacity>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <View style={styles.list}>
                {products.map((product) => (
                    <View key={product.id} style={styles.card}>
                        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="cover" />

                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>{product.name}</Text>
                            <Text style={styles.cardText}>Pris: {product.price}</Text>
                            <Text style={styles.cardText}>ImageUrl: {product.imageUrl}</Text>
                            <Text style={styles.cardText}>Beskrivelse: {product.description}</Text>
                            <Text style={styles.cardHint}>id: {product.id}</Text>
                        </View>

                        <View style={styles.actions}>
                            <TouchableOpacity style={styles.editBtn} onPress={() => startEdit(product)} disabled={loading}>
                                <Text style={styles.actionText}>Rediger</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(product)} disabled={loading}>
                                <Text style={styles.actionText}>Slet</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1a1a2e' },
    content: { padding: 24, paddingBottom: 40 },
    title: { fontSize: 28, fontWeight: '700', color: '#eee', marginBottom: 4 },
    subtitle: { fontSize: 14, color: '#888', marginBottom: 20 },
    form: { marginBottom: 16 },
    input: {
        backgroundColor: '#16213e',
        borderRadius: 8,
        padding: 14,
        color: '#eee',
        fontSize: 16,
    },
    inputSpacing: { marginBottom: 10 },
    textArea: { minHeight: 90, textAlignVertical: 'top' },
    addBtn: {
        backgroundColor: '#27ae60',
        borderRadius: 8,
        padding: 14,
        alignItems: 'center',
    },
    cancelBtn: {
        backgroundColor: '#6c757d',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    button: {
        backgroundColor: '#4a90d9',
        borderRadius: 8,
        padding: 14,
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    error: { color: '#e74c3c', marginBottom: 12 },
    list: { gap: 10 },
    card: {
        backgroundColor: '#16213e',
        borderRadius: 10,
        padding: 14,
        gap: 12,
    },
    image: {
        width: '100%',
        height: 140,
        borderRadius: 8,
        backgroundColor: '#0f3460',
    },
    cardContent: { gap: 4 },
    cardTitle: { color: '#eee', fontSize: 16, fontWeight: '700' },
    cardText: { color: '#bbb' },
    cardHint: { color: '#777', marginTop: 6, fontSize: 12 },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    editBtn: {
        backgroundColor: '#f39c12',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    deleteBtn: {
        backgroundColor: '#e74c3c',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    actionText: { color: '#fff', fontWeight: '600' },
});

